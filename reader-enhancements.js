/* Shared practical reader enhancements for the Personal Interlinear Siddur. */
(function () {
  "use strict";
  const PREF_KEY = "personal-interlinear-siddur:reader-settings:v1";
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(PREF_KEY) || "{}"); } catch (_) {}
  const save = () => { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (_) {} };
  const main = document.querySelector("main");
  const pathKey = location.pathname;

  const css = document.createElement("style");
  css.textContent = `
.reader-enhancement-controls{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .8rem;margin:.35rem 0}
.reader-enhancement-controls label{display:inline-flex;align-items:center;gap:.4rem;min-height:44px;padding:.15rem .25rem}
.reader-enhancement-controls input[type=range]{width:7rem;max-width:28vw}
.reader-enhancement-controls output{min-width:3em;font-variant-numeric:tabular-nums}
.reader-enhancement-controls a{display:inline-flex;align-items:center;min-height:44px;padding:.15rem .4rem}
.reader-high-contrast{--ink:#111;--muted:#343434;--line:#737373;--accent:#073f36;--soft:#e4e8e5}
.reader-high-contrast .tr,.reader-high-contrast .translit{color:#263b34!important}
.reader-high-contrast a{color:#064b40}\n.reader-controls-hint{font-size:.84rem;color:var(--muted,#706d64);margin:.2rem 0 .5rem}
.reader-connectivity{padding:.65rem 1rem;background:#fff3cd;color:#24231f;border-block:2px solid #856404}
.reader-connectivity[hidden]{display:none}
.reader-connectivity button{min-height:44px;padding:.45rem .8rem;margin-inline-start:.5rem}
.reader-progress{display:flex;align-items:center;gap:.6rem;flex-wrap:wrap;margin:.4rem 0 .8rem;font-size:.9rem}
.reader-progress progress{width:min(14rem,45vw);height:1rem}
.reader-bottom-nav{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0;padding:.8rem 0;border-top:1px solid var(--line,#dedbd1)}
.reader-bottom-nav a{display:inline-flex;align-items:center;min-height:44px;padding:.45rem .7rem;border:1px solid var(--line,#dedbd1);border-radius:8px}
`;
  document.head.append(css);

  const names = new Map([["he","hebrew"],["tr","transliteration"],["en","english"]]);
  const toggles = [...new Set([...document.querySelectorAll("[data-toggle],#he,#tr,#en")])];
  for (const input of toggles) {
    const name = input.dataset.toggle || names.get(input.id);
    if (!name) continue;
    if (typeof prefs[name] === "boolean") {
      input.checked = prefs[name];
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
    input.addEventListener("change", () => { prefs[name] = input.checked; save(); });
  }

  const size = document.querySelector("#hebrew-size,#size");
  if (size) {
    const sizeKey = "hebrewSize:" + pathKey;
    if (prefs[sizeKey]) { size.value = prefs[sizeKey]; size.dispatchEvent(new Event("input", { bubbles: true })); }
    const setValueText = () => { size.setAttribute("aria-valuetext", size.value + (Number(size.max) <= 48 ? " pixels" : " percent")); };
    setValueText();
    size.addEventListener("input", () => { prefs[sizeKey] = size.value; save(); setValueText(); });
  }

  const controls = document.querySelector(".reading-controls,.controls,.reader-controls");
  if (controls) {
    let extra = document.createElement("div"); extra.className = "reader-enhancement-controls"; extra.setAttribute("aria-label","Additional reading controls");
    if (size) {
      const label = document.createElement("label"); label.append("Transliteration size ");
      const range = document.createElement("input"); range.type = "range"; range.min = "14"; range.max = "24"; range.value = "17"; range.setAttribute("aria-label","Transliteration font size in pixels");
      const output = document.createElement("output"); output.textContent = "17 px"; output.setAttribute("aria-live","polite");
      label.append(range, output); extra.append(label);
      const transKey = "transliterationSize:" + pathKey;
      if (prefs[transKey]) range.value = prefs[transKey];
      const apply = () => { document.documentElement.style.setProperty("--transliteration-size", range.value+"px"); output.value=range.value+" px"; range.setAttribute("aria-valuetext",range.value+" pixels"); };
      apply(); range.addEventListener("input",()=>{prefs[transKey]=range.value;save();apply();});
    }
    const contrastLabel=document.createElement("label"), contrast=document.createElement("input");
    contrast.type="checkbox"; contrast.checked=!!prefs.highContrast; contrastLabel.append(contrast," Higher contrast"); extra.append(contrastLabel);
    document.documentElement.classList.toggle("reader-high-contrast",contrast.checked);
    contrast.addEventListener("change",()=>{prefs.highContrast=contrast.checked;save();document.documentElement.classList.toggle("reader-high-contrast",contrast.checked);});
    const guide=document.createElement("a");guide.className="reader-pronunciation-help";guide.href=new URL("../../docs/PRONUNCIATION-GUIDE.md",location.href).href;guide.textContent="Pronunciation key";extra.append(guide);
    const hint=document.createElement("p");hint.className="reader-controls-hint";hint.textContent="Keyboard: use Tab to reach controls, Space to toggle checkboxes, and arrow keys to adjust sliders.";controls.insertAdjacentElement("afterend",hint);controls.insertAdjacentElement("afterend",extra);
  }

  const transitStyle=document.createElement("style");
  transitStyle.textContent=".tr,.translit{font-size:var(--transliteration-size,1em)}";
  document.head.append(transitStyle);

  const banner=document.createElement("div"); banner.className="reader-connectivity"; banner.hidden=true;
  const statusMessage = document.createElement("span");
  statusMessage.setAttribute("role", "status");
  const retry = document.createElement("button");
  retry.type = "button";
  banner.append(statusMessage, retry);
  const header=document.querySelector("header"); if(header)header.insertAdjacentElement("afterend",banner); else document.body.prepend(banner);
  const showOffline=()=>{banner.hidden=false;statusMessage.textContent="Connection unavailable; this page may be using its saved copy.";retry.textContent="Try again";};
  const showOnline=()=>{banner.hidden=false;statusMessage.textContent="Connection restored.";retry.textContent="Reload latest reader";};
  window.addEventListener("offline",showOffline);
  window.addEventListener("online",showOnline);
  if(!navigator.onLine)showOffline();
  retry.addEventListener("click",async()=>{
    if(!navigator.onLine){location.reload();return;}
    try { const reg=await navigator.serviceWorker?.getRegistration(); await reg?.update(); } catch (_) {}
    try { sessionStorage.setItem("siddur-scroll:"+pathKey,String(window.scrollY)); } catch (_) {}
    location.reload();
  });
  try { const saved=Number(sessionStorage.getItem("siddur-scroll:"+pathKey)); if(saved>0)requestAnimationFrame(()=>window.scrollTo(0,saved)); } catch (_) {}

  if(main){
    const markers=[...main.querySelectorAll("h2,h3")].filter(h=>!h.closest("nav,.card,.install,footer,.reader-progress"));
    if(markers.length>2){
      const nav=document.createElement("div");nav.className="reader-progress";
      const label=document.createElement("span");const bar=document.createElement("progress");bar.max=markers.length;bar.value=1;
      const title=i=>markers[i].textContent.trim().replace(/\\s+/g," ");
      label.textContent="Section 1 of "+markers.length+": "+title(0);
      nav.append(label,bar);const firstControl=main.querySelector(".reading-controls,.controls,.reader-controls,.note");
      if(firstControl)firstControl.insertAdjacentElement("afterend",nav);else main.prepend(nav);
      let active=0;const update=()=>{let found=0;for(let i=0;i<markers.length;i++)if(markers[i].getBoundingClientRect().top<window.innerHeight*.35)found=i;if(found!==active){active=found;label.textContent="Section "+(active+1)+" of "+markers.length+": "+title(active);bar.value=active+1;}};
      window.addEventListener("scroll",()=>requestAnimationFrame(update),{passive:true});update();
    }
    const sequence=main.querySelector(".sequence-nav");
    if(sequence){
      const bottom=document.createElement("nav");bottom.className="reader-bottom-nav";bottom.setAttribute("aria-label","Continue reading");
      for(const a of sequence.querySelectorAll("a"))bottom.append(a.cloneNode(true));
      const top=document.createElement("a");top.href="#main-content";top.textContent="Back to top";bottom.append(top);
      main.append(bottom);
    }
  }
})();