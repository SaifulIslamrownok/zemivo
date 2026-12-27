/* Zemivo shared page navigation: local page-to-page links only. */
(()=>{
"use strict";
if(document.getElementById("zemivo-global-navigation")) return;
const paths=["all-pages.html","Affiliate-KYC-Admin.html","App.html","Checkin.html","Clinic-management.html","Contacts.html","Content -preferences.html","Cookie -policy.html","Coupons.html","Creator-dashboard.html","Fundraisers.html","Health.html","Jobs.html","Notification -settings.html","Pages.html","Password-change.html","Payments.html","Photos.html","Post-archiev.html","Professional.html","Requests.html","Security .html","Shop.html","Subscriptions.html","Videos.html","Watch.html","Zemivo search.html","about.html","accessibility.html","account-center.html","activity -log.html","ad -center.html","admin-users.html","admin.html","affiliate.html","ai-business.html","archive.html","badges.html","birthdays.html","blocked -users.html","blocked.html","cart.html","close-friends.html","coin.html","community-guidelines.html","creator-tools.html","deactivate-account.html","delete-account.html","download-data.html","earn.html","education.html","email-settings.html","events.html","favorites.html","feed-preferences.html","feed.html","followers.html","following.html","friends.html","games.html","groups.html","help-center.html","help.html","home.html","index.html","insights.html","invites.html","language.html","live.html","login.html","marketplace.html","memories.html","messenger.html","monetization.html","music.html","notifications.html","orders.html","privacy-checkup.html","privacy.html","profile.html","qr-code.html","qr-scanner.html","referrals.html","religion-trust.html","report.html","saved.html","school-management.html","search.html","settings.html","signup.html","stories.html","support.html","terms.html","trash.html","travel.html","two-factor.html","verification.html","wallet.html","wishlist.html","zemivo-3d-variation-test.html","zemivo-3d.html","zemivo-audio-test.html","zemivo-content-test.html","zemivo-core.html","zemivo-image-test.html","zemivo-living-world-3.html","zemivo-living-world-complete.html","zemivo-living-world.html","zemivo-video-test.html"];
const current=decodeURIComponent(location.pathname.split("/").pop()||"index.html");
const pages=paths.map(path=>({path,label:path.replace(/\.html?$/i,"").replace(/[-_]+/g," ").replace(/\s+/g," ").trim().replace(/\b\w/g,c=>c.toUpperCase())}));
const style=document.createElement("style");
style.textContent=`
#zemivo-global-navigation{position:fixed;right:14px;bottom:14px;z-index:2147483000;font:14px/1.4 system-ui,Arial,sans-serif;color:#f8fbff}
#zemivo-nav-toggle{border:1px solid #67e8f9aa;border-radius:999px;padding:12px 17px;background:linear-gradient(135deg,#075985,#312e81);color:white;font-weight:800;box-shadow:0 8px 26px #02061766;cursor:pointer;touch-action:manipulation}
#zemivo-nav-panel{display:none;width:min(340px,calc(100vw - 28px));max-height:min(72vh,620px);overflow:hidden;margin-bottom:9px;padding:13px;border:1px solid #67e8f966;border-radius:18px;background:rgba(5,20,43,.98);box-shadow:0 18px 48px #02061788;backdrop-filter:blur(16px)}
#zemivo-nav-panel[data-open="true"]{display:flex;flex-direction:column}
#zemivo-nav-panel h2{font-size:14px;margin:2px 4px 10px;color:#a5f3fc}
#zemivo-nav-search{width:100%;box-sizing:border-box;padding:11px 12px;margin:0 0 9px;border:1px solid #67e8f966;border-radius:10px;background:#ffffff12;color:#fff;font:inherit}
#zemivo-nav-search::placeholder{color:#cbd5e1}
#zemivo-nav-links{display:grid;grid-template-columns:1fr 1fr;gap:7px;overflow:auto;overscroll-behavior:contain;padding:1px}
#zemivo-nav-links a{display:flex;gap:7px;align-items:center;min-height:38px;padding:8px;border-radius:10px;background:#ffffff12;color:#f8fbff;text-decoration:none;border:1px solid #ffffff18;overflow-wrap:anywhere}
#zemivo-nav-links a[aria-current="page"]{border-color:#67e8f9;background:#0e749055}
#zemivo-nav-links a:focus-visible,#zemivo-nav-toggle:focus-visible,#zemivo-nav-search:focus-visible{outline:3px solid #67e8f9;outline-offset:3px}
#zemivo-nav-links a:hover{background:#0e749055}
@media(max-width:520px){#zemivo-global-navigation{right:9px;bottom:9px}#zemivo-nav-toggle{padding:11px 15px}}
@media(prefers-reduced-motion:reduce){#zemivo-nav-panel,#zemivo-nav-toggle{scroll-behavior:auto;transition:none}}
`;
document.head.appendChild(style);
const root=document.createElement("div");root.id="zemivo-global-navigation";
const panel=document.createElement("section");panel.id="zemivo-nav-panel";panel.setAttribute("aria-label","Zemivo page navigation");panel.setAttribute("data-open","false");
const heading=document.createElement("h2");heading.textContent="ZEMIVO · সব পেজে যাতায়াত";
const search=document.createElement("input");search.id="zemivo-nav-search";search.type="search";search.placeholder="পেজ খুঁজুন…";search.setAttribute("aria-label","পেজ খুঁজুন");
const links=document.createElement("nav");links.id="zemivo-nav-links";
for(const page of pages){const a=document.createElement("a");a.href=page.path;a.textContent=page.label;if(page.path===current)a.setAttribute("aria-current","page");links.appendChild(a);}
search.addEventListener("input",()=>{const q=search.value.trim().toLocaleLowerCase();for(const a of links.children)a.hidden=!a.textContent.toLocaleLowerCase().includes(q);});
panel.append(heading,search,links);
const toggle=document.createElement("button");toggle.id="zemivo-nav-toggle";toggle.type="button";toggle.textContent="☰ Zemivo Menu";toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls",panel.id);
toggle.addEventListener("click",()=>{const open=panel.getAttribute("data-open")!=="true";panel.setAttribute("data-open",String(open));toggle.setAttribute("aria-expanded",String(open));if(open)search.focus();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){panel.setAttribute("data-open","false");toggle.setAttribute("aria-expanded","false");}});
root.append(panel,toggle);document.body.appendChild(root);
})();