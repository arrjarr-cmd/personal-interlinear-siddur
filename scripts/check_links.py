#!/usr/bin/env python3
"""Check local href/src references in repository HTML without third-party packages."""
from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys

ROOT = Path(__file__).resolve().parents[1]
IGNORE_DIRS = {".git", "node_modules", "_site"}


class References(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.values: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        for key, value in attrs:
            if key and key.lower() in {"href", "src"} and value:
                self.values.append((key.lower(), value.strip()))


def html_files() -> list[Path]:
    return sorted(
        path for path in ROOT.rglob("*.html")
        if not any(part in IGNORE_DIRS for part in path.relative_to(ROOT).parts)
    )


def resolve_target(source: Path, value: str) -> Path | None:
    parsed = urlsplit(value)
    if parsed.scheme or parsed.netloc or value.startswith("#"):
        return None

    raw = unquote(parsed.path)
    if not raw:
        return None
    target = (ROOT / raw.lstrip("/")) if raw.startswith("/") else (source.parent / raw)
    target = target.resolve()
    if target.is_dir() or parsed.path.endswith("/"):
        target = target / "index.html"
    return target


def main() -> int:
    failures: list[str] = []
    scanned = 0
    for source in html_files():
        parser = References()
        try:
            parser.feed(source.read_text(encoding="utf-8"))
        except (OSError, UnicodeError) as exc:
            failures.append(f"{source.relative_to(ROOT)}: cannot read HTML: {exc}")
            continue
        scanned += 1
        for attribute, value in parser.values:
            target = resolve_target(source, value)
            if target is None:
                continue
            try:
                target.relative_to(ROOT)
            except ValueError:
                failures.append(f"{source.relative_to(ROOT)}: {attribute} escapes repository: {value}")
                continue
            if not target.is_file():
                failures.append(f"{source.relative_to(ROOT)}: missing {attribute} target: {value}")

    if failures:
        print("\n".join(failures))
        print(f"Found {len(failures)} broken local references across {scanned} HTML files.")
        return 1
    print(f"Checked local href/src references in {scanned} HTML files; all targets exist.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
