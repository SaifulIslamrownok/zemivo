/* Zemivo shared page navigation — local links only; no tracking or data collection. */
(()=>{
"use strict";
if(document.getElementById("zemivo-global-navigation")) return;
const pages=[
["Home","index.html","⌂"],["Feed","feed.html","▤"],["Friends","friends.html","♧"],["Stories","stories.html","◉"],
["Groups","groups.html","◎"],["Events","events.html","▦"],["Messenger","messenger.html","✉"],
["Notifications","notifications.html","♢"],["Search","search.html","⌕"],["Profile","profile.html","◉"],
["Marketplace","marketplace.html","▣"],["Saved","saved.html","▤"],["Insights","insights.html","▥"],
["Referrals","referrals.html","↗"],["AI Business","ai-business.html","✦"],["Health AI","Health.html","⚕"],
["Education AI","education.html","🎓"],["Zemivo Search","Zemivo search.html","⌕"],["Help Center","help-center.html","?"],
["Settings","settings.html","⚙"]
].filter(x=>x[1]!==location.pathname.split("/").pop() || x[1]==="index.html");
const style=document.createElement("style");
style.textContent=`
#zemivo-global-navigation{position:fixed;right:16px;bottom:16px;z-index:2147483000;font:14px/1.4 system-ui,Arial,sans-serif;color:#f8fbff}
#zemivo-nav-toggle{border:1px solid #67e8f9aa;border-radius:999px;padding:12px 17px;background:linear-gradient(135deg,#075985,#312e81);color:white;font-weight:800;box-shadow:0 8px 26px #02061766;cursor:pointer}
#zemivo-nav-panel{display:none;width:min(310px,calc(100vw - 32px));max-height:min(65vh,520px);overflow:auto;margin-bottom:9px;padding:13px;border:1px solid #67e8f966;border-radius:18px;background:rgba(5,20,43,.97);box-shadow:0 18px 48px #02061788;backdrop-filter:blur(16px)}
#zemivo-nav-panel[data-open="true"]{display:block}
#zemivo-nav-panel h2{font-size:14px;margin:2px 4px 10px;color:#a5f3fc}
#zemivo-nav-links{display:grid;grid-template-columns:1fr 1fr;gap:7px}
#zemivo-nav-links a{display:flex;gap:8px;align-items:center;padding:10px;border-radius:10px;background:#ffffff12;color:#f8fbff;text-decoration:none;border:1px solid #ffffff18}
#zemivo-nav-links a:focus-visible,#zemivo-nav-toggle:focus-visible{outline:3px solid #67e8f9;outline-offset:3px}
#zemivo-nav-links a:hover{background:#0e749055}
@media(max-width:520px){#zemivo-global-navigation{right:10px;bottom:10px}#zemivo-nav-toggle{padding:11px 15px}}
@media(prefers-reduced-motion:reduce){#zemivo-nav-panel,#zemivo-nav-toggle{scroll-behavior:auto;transition:none}}
`;
document.head.appendChild(style);
const root=document.createElement("div");root.id="zemivo-global-navigation";
const panel=document.createElement("section");panel.id="zemivo-nav-panel";panel.setAttribute("aria-label","Zemivo page navigation");panel.setAttribute("data-open","false");
const heading=document.createElement("h2");heading.textContent="ZEMIVO · পেজ সংযোগ";
const links=document.createElement("nav");links.id="zemivo-nav-links";
for(const [label,href,icon] of pages){const a=document.createElement("a");a.href=href;a.innerHTML="";
const mark=document.createElement("span");mark.setAttribute("aria-hidden","true");mark.textContent=icon;
const text=document.createElement("span");text.textContent=label;a.append(mark,text);links.appendChild(a);}
panel.append(heading,links);
const toggle=document.createElement("button");toggle.id="zemivo-nav-toggle";toggle.type="button";toggle.textContent="☰ Zemivo Menu";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls",panel.id);
toggle.addEventListener("click",()=>{const open=panel.getAttribute("data-open")!=="true";panel.setAttribute("data-open",String(open));toggle.setAttribute("aria-expanded",String(open));});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){panel.setAttribute("data-open","false");toggle.setAttribute("aria-expanded","false");}});
root.append(panel,toggle);document.body.appendChild(root);
})();