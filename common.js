"use strict";
/* Shared header, footer and helpers for the public pages. */
(function(){
  const NAV=[["الرئيسية","index.html"],["الأخبار","news.html"],["النشاطات","news.html?cat=activities"],["معرض الصور","gallery.html"],["الفيديوهات","videos.html"],["من نحن","about.html"],["تواصل معنا","index.html#contact"]];
  window.sb=window.supabase.createClient("https://hubdemnxzldlilyyjoyh.supabase.co","sb_publishable_lOM6aOp6NU7nHozpTpsTSA_HfBb-Xqq",{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});
  window.$=id=>document.getElementById(id);
  window.esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  window.fmt=d=>d?new Date(d).toLocaleDateString("ar-LB",{year:"numeric",month:"long",day:"numeric"}):"";
  window.ytId=u=>{const m=String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);return m?m[1]:null};
  window.igUrl=u=>{const m=String(u).match(/instagram\.com\/(p|reel|tv)\/([\w-]+)/);return m?"https://www.instagram.com/"+m[1]+"/"+m[2]+"/embed":null};
  window.embed=u=>ytId(u)?`<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${ytId(u)}" title="فيديو" loading="lazy" allowfullscreen></iframe></div>`
    :igUrl(u)?`<iframe class="ig" src="${esc(igUrl(u))}" title="منشور إنستغرام" loading="lazy" allowfullscreen scrolling="no"></iframe>`:"";
  window.card=a=>`<a class="card" href="./article.html?s=${encodeURIComponent(a.slug)}"><div class="ph">${a.cover_image_url?`<img src="${esc(a.cover_image_url)}" alt="" loading="lazy">`:""}</div><div class="tx">${a.news_categories?.name?`<span class="cat">${esc(a.news_categories.name)}</span>`:""}<h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><div class="meta">${fmt(a.published_at)}</div></div></a>`;

  const here=location.pathname.split("/").pop()||"index.html";
  const links=(cls)=>NAV.map(([t,h])=>`<a href="./${h}"${h===here?' aria-current="page"':""}>${t}</a>`).join("");
  const h=$("siteHeader");
  if(h)h.outerHTML=`<header class="site-header"><div class="wrap bar">
    <a class="brand" href="./index.html"><img src="./LOGO KASHEF.png" alt="شعار كشافة الرسالة الإسلامية"><span><b>فوج الإمام الكاظم (ع)</b><small>الشياح - مارون مسك</small></span></a>
    <nav class="nav" aria-label="القائمة الرئيسية">${links()}<a class="login" href="./login.html">تسجيل الدخول</a></nav>
    <button class="burger" id="burger" aria-label="فتح القائمة" aria-expanded="false"><i class="bi bi-list"></i></button></div></header>
    <div class="drawer-bg" id="drawerBg"></div><aside class="drawer" id="drawer">${links()}<a class="login" href="./login.html">تسجيل الدخول</a></aside>`;
  const f=$("siteFooter");
  if(f)f.outerHTML=`<footer class="site-footer"><div class="wrap"><div class="f-brand"><img src="./LOGO KASHEF.png" alt=""><div><b style="color:#fff">جمعية كشافة الرسالة الإسلامية</b><br><small>فوج الإمام الكاظم (ع) - الشياح مارون مسك</small></div></div>
    <div class="f-soc" id="footSocial"></div><div class="copy">© ${new Date().getFullYear()} جميع الحقوق محفوظة · كشاف دوماً مستعد</div></div></footer>`;
  fetch("./config/social-links.json").then(r=>r.json()).then(c=>{const s=$("footSocial");if(s)s.innerHTML=c.links.filter(l=>l.id!=="whatsapp-group").map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(l.title)}"><i class="bi ${esc(l.icon)}"></i></a>`).join("")}).catch(()=>{});
  const t=o=>{document.body.classList.toggle("menu-open",o);$("burger").setAttribute("aria-expanded",String(o))};
  $("burger").onclick=()=>t(true);$("drawerBg").onclick=()=>t(false);
  $("drawer").addEventListener("click",e=>{if(e.target.closest("a"))t(false)});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")t(false)});
})();
