const $=id=>document.getElementById(id),enc=encodeURIComponent,P=document.body.dataset.page,qs=new URLSearchParams(location.search),K=Object.keys(G);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const li=a=>a.map(x=>`<li>${esc(x)}</li>`).join(""),out=$("out");
const WT={"Cape Town":"Cape Town","Johannesburg":"Johannesburg","Durban":"Durban","Kruger area":"Kruger National Park","Victoria Falls":"Victoria Falls","Harare":"Harare","Bulawayo":"Bulawayo","Elsewhere":"Great Zimbabwe","Nairobi":"Nairobi","Maasai Mara":"Maasai Mara","Mombasa":"Mombasa","Amboseli":"Amboseli National Park","Cairo":"Giza pyramid complex","Luxor":"Luxor","Aswan":"Aswan","Red Sea":"Hurghada","Marrakech":"Marrakesh","Fes":"Fez, Morocco","Chefchaouen":"Chefchaouen","Casablanca":"Hassan II Mosque","Merzouga":"Merzouga","Paris":"Eiffel Tower","Nice":"Nice","Lyon":"Lyon","Bordeaux":"Bordeaux","Normandy":"Mont-Saint-Michel","Tokyo":"Tokyo","Kyoto":"Kyoto","Osaka":"Osaka Castle","Hiroshima":"Hiroshima","Dubai":"Dubai","Abu Dhabi":"Sheikh Zayed Grand Mosque"};
const PC={};
const pic=(city,flag)=>MY[city]?`<div class="pic"><img src="${esc(MY[city])}" alt="${esc(city)}" loading="lazy"></div>`:`<div class="pic" data-w="${esc(WT[city]||city)}" data-a="${esc(city)}" role="img" aria-label="${esc(city)}">${flag}</div>`;
function loadPics(){document.querySelectorAll(".pic[data-w]").forEach(el=>{
  const t=el.dataset.w,put=u=>{const i=new Image();i.alt=el.dataset.a;i.loading="lazy";i.onload=()=>{el.removeAttribute("role");el.removeAttribute("aria-label");el.replaceChildren(i)};i.src=u};
  const wiki=()=>{if(PC[t])return put(PC[t]);fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+enc(t.replace(/ /g,"_"))).then(r=>r.json()).then(j=>{const u=j.thumbnail&&j.thumbnail.source;if(u){PC[t]=u;put(u)}}).catch(()=>{})};
  tryImg("images/"+slug(el.dataset.a)+".jpg",put,wiki)})}
const NAV=[["index","Countries"],["contact","Contact"]];
$("nav").innerHTML=`<nav aria-label="Main"><b>🌍 ExploreWorld</b>${NAV.map(n=>`<a href="${n[0]}.html"${n[0]===P||(P!=="contact"&&n[0]==="index")?' aria-current="page"':""}>${n[1]}</a>`).join("")}</nav>`;
$("foot").textContent="© ExploreWorld. Built as a school project. Photos and summaries come from Wikipedia and Wikimedia Commons; maps by Google Maps. Check prices and entry rules before you travel.";
const head=(t,p)=>$("hd").innerHTML=`<h1>${t}</h1><p>${p}</p>`;
const MAP="https://www.google.com/maps/search/?api=1&query=",mp=q=>MAP+enc(q);
const wapi=p=>"https://en.wikipedia.org/w/api.php?format=json&origin=*&action=query&"+p;
const mb=(q,t)=>`<a class="btn" target="_blank" rel="noopener" href="${mp(q)}">${esc(t)}</a>`;
let ALL=null;
const loadAll=()=>ALL?Promise.resolve(ALL):fetch("https://restcountries.com/v3.1/all?fields=name,flags,region").then(r=>r.json()).then(l=>(ALL=l.map(c=>({n:c.name.common,r:c.region,i:c.flags.png})).sort((a,b)=>a.n.localeCompare(b.n)))).catch(()=>(ALL=K.map(n=>({n,r:"",e:G[n].f}))));
function go(q){q=q.trim();if(!q)return;const l=(ALL||K.map(n=>({n}))).find(c=>c.n.toLowerCase()===(ALIAS[q.toLowerCase()]||q).toLowerCase());location.href=l?"country.html?c="+enc(l.n):"place.html?q="+enc(q)}
const slug=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const EXT=["jpg","jpeg","png","webp"];
const tryImg=(u,ok,no,k=0)=>{const b=u.replace(/\.jpg$/,""),i=new Image();i.onload=()=>ok(b+"."+EXT[k]);i.onerror=()=>k+1<EXT.length?tryImg(u,ok,no,k+1):(console.warn("Photo not found:",u),no&&no());i.src=b+"."+EXT[k]};
let HB="",HN="";const bg=u=>{if(u)$("hd").style.backgroundImage=`linear-gradient(rgba(7,36,51,.62),rgba(7,36,51,.62)),url("${u}")`};
function hero(t,p,v){
  head(t,p);
  $("hd").insertAdjacentHTML("beforeend",`<form autocomplete="off"><input id="q" list="names" value="${esc(v||"")}" placeholder="Search a country or a place, e.g. Kenya or Table Mountain" aria-label="Search a country or place" required><datalist id="names">${K.map(n=>`<option value="${esc(n)}">`).join("")}</datalist><button>Search</button><button type="button" class="alt" id="sur">Surprise me</button></form>`);
  $("hd").querySelector("form").onsubmit=e=>{e.preventDefault();go($("q").value)};
  $("sur").onclick=async()=>{const l=await loadAll();location.href="country.html?c="+enc(l[Math.floor(Math.random()*l.length)].n)};
  const fb=HB||SITE.hero;if(HN)tryImg("images/"+slug(HN)+"_hero.jpg",bg,()=>bg(fb));else if(fb)bg(fb);else if(P==="index")tryImg("images/hero.jpg",bg);
  loadAll().then(l=>{$("names").innerHTML=l.map(c=>`<option value="${esc(c.n)}">`).join("")});
}
const hotelRow=(h,n)=>`<div class="hotel"><div><b><a target="_blank" rel="noopener" href="${mp(h[0]+", "+h[1])}">${esc(h[0])}</a></b><br><span>${esc(h[1])}</span></div><span>${esc(h[2])}</span></div>`;

if(P==="index"){
  hero("Where would you wake up next week?","Pick any country to see its top places, where to stay and how to get around. Or search for a place you already have in mind.");
  const gal=SITE.gallery.length?`<section><h3>Photo gallery</h3><div class="gal">${SITE.gallery.map(g=>`<figure><img src="${esc(g[0])}" alt="${esc(g[1]||"")}" loading="lazy"><figcaption>${esc(g[1]||"")}</figcaption></figure>`).join("")}</div></section>`:"";
  out.innerHTML=`<p class="msg">Loading countries…</p>`;
  loadAll().then(l=>{
    const R=["All",...[...new Set(l.map(c=>c.r).filter(Boolean))].sort()];
    const draw=r=>{$("grid").innerHTML=l.filter(c=>r==="All"||c.r===r).map(c=>`<a class="card" href="country.html?c=${enc(c.n)}">${c.i?`<img class="fl" src="${esc(c.i)}" alt="" loading="lazy">`:`<span class="flag" aria-hidden="true">${c.e||""}</span>`}<b>${esc(c.n)}</b><br><small>${esc(c.r||"")}${G[c.n]?" · Full guide":""}</small></a>`).join("");
      document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-pressed",b.textContent===r))};
    out.innerHTML=`${gal}${l.length<20?`<p class="note">Showing the built-in guides only. Connect to the internet to see every country.</p>`:""}<div class="chips tabs" role="group" aria-label="Filter by region">${R.map(r=>`<button type="button">${esc(r)}</button>`).join("")}</div><p class="msg">${l.length} countries. Countries marked “Full guide” have hand-picked places, hotels and transport tips.</p><div class="grid" id="grid"></div>`;
    document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>draw(b.textContent));draw("All");
  });
}

if(P==="country"){
  const q=(qs.get("c")||"").trim();
  const k=K.find(n=>n.toLowerCase()===(ALIAS[q.toLowerCase()]||q).toLowerCase());
  if(k){const d=G[k];HB=MY[k]||"";HN=k;
    hero(`${d.f} ${esc(k)}`,"Top places, where to stay and how to get around. Search for a specific place any time.");
    out.innerHTML=`${FACT[k]?`<p class="note"><b>Did you know?</b> ${esc(FACT[k])}</p>`:""}
    <div class="facts"><div><small>Capital</small>${esc(d.cap)}</div><div><small>Currency</small>${esc(d.cur)}</div><div><small>Languages</small>${esc(d.lang)}</div><div><small>Best time to visit</small>${esc(d.best)}</div></div>
    <section><h3>Top 5 tourist places</h3><div class="cgrid">${TOP[k].map((t,i)=>`<div class="city">${pic(t[0],d.f)}<div class="cb"><h4>${i+1}. ${esc(t[0])}</h4><small>${esc(t[1])}</small><p>${esc(t[2])}</p><a class="btn" target="_blank" rel="noopener" href="${mp(t[0]+", "+k)}">Open in Maps</a><a class="btn" href="place.html?q=${enc(t[0])}">More info</a></div></div>`).join("")}</div></section>
    <section><h3>Where to stay</h3>${d.hotels.map(h=>hotelRow(h,k)).join("")}<p>${mb("hotels in "+k,"More hotels in "+k)}</p><p class="msg">Examples only. Check current prices and availability before you book.</p></section>
    <section><h3>More places to visit</h3><div class="cgrid">${d.cities.map(c=>`<div class="city">${pic(c[0],d.f)}<div class="cb"><h4>${esc(c[0])}</h4><ul>${c[1].map(a=>`<li><a target="_blank" rel="noopener" href="${mp(a+", "+c[0]+", "+k)}">${esc(a)}</a></li>`).join("")}</ul></div></div>`).join("")}</div></section>
    <section><h3>Getting around</h3><ul class="list">${li(d.tr)}</ul><p>${mb("airports in "+k,"Airports")}${mb("train stations in "+k,"Train stations")}${mb("public transport in "+d.cap.split(",")[0],"Public transport in "+d.cap.split(",")[0])}</p></section>`;
    loadPics();
  }else{
    hero(esc(q||"Pick a country"),"Top places, where to stay and how to get around. Search for a specific place any time.");
    if(!q)out.innerHTML=`<p class="msg">Choose a country from the <a href="index.html">Countries</a> page.</p>`;
    else (async()=>{
      out.innerHTML=`<p class="msg">Looking up ${esc(q)}…</p>`;
      try{
        const F="&fields=name,capital,currencies,languages,flags,subregion,region,population";
        let r=await fetch(`https://restcountries.com/v3.1/name/${enc(q)}?fullText=true`+F);if(!r.ok)r=await fetch(`https://restcountries.com/v3.1/name/${enc(q)}?`+F);
        if(!r.ok)throw 0;const c=(await r.json())[0],n=c.name.common,cap=(c.capital||[n])[0];
        document.querySelector("#hd h1").textContent=n;tryImg("images/"+slug(n)+"_hero.jpg",bg);
        const w=await (await fetch(wapi("generator=search&gsrlimit=15&prop=pageimages|extracts&piprop=thumbnail&pithumbsize=500&exintro=1&explaintext=1&exsentences=2&gsrsearch="+enc(n+" tourist attractions")))).json();
        const all=Object.values((w.query||{}).pages||{}).sort((a,b)=>a.index-b.index).filter(p=>p.title!==n&&!/^(List of|Tourism|Outline|Geography|History|Culture)/i.test(p.title));
        const top=[...all.filter(p=>p.thumbnail),...all.filter(p=>!p.thumbnail)].slice(0,5);
        out.innerHTML=`<img class="banner" style="width:120px;height:auto" src="${esc(c.flags.png)}" alt="Flag of ${esc(n)}">
        <p class="note">We don’t have a hand-picked guide for ${esc(n)} yet. These places are suggestions from Wikipedia, and every link opens Google Maps.</p>
        <div class="facts"><div><small>Capital</small>${esc((c.capital||["n/a"]).join(", "))}</div><div><small>Region</small>${esc(c.subregion||c.region)}</div><div><small>Currency</small>${esc(Object.values(c.currencies||{}).map(x=>x.name).join(", ")||"n/a")}</div><div><small>Languages</small>${esc(Object.values(c.languages||{}).join(", ")||"n/a")}</div></div>
        <section><h3>Top places</h3>${top.length?`<div class="cgrid">${top.map((p,i)=>`<div class="city"><div class="pic">${p.thumbnail?`<img src="${esc(p.thumbnail.source)}" alt="${esc(p.title)}" loading="lazy">`:"📍"}</div><div class="cb"><h4>${i+1}. ${esc(p.title)}</h4><p>${esc(p.extract||"")}</p><a class="btn" target="_blank" rel="noopener" href="${mp(p.title+", "+n)}">Open in Maps</a><a class="btn" href="place.html?q=${enc(p.title)}">More info</a></div></div>`).join("")}</div>`:`<p class="msg">No suggestions found.</p>`}</section>
        <section><h3>Hotels, places and transport</h3><p>${mb("hotels in "+cap,"Hotels in "+cap)}${mb("hotels in "+n,"Hotels in "+n)}${mb("tourist attractions in "+n,"Attractions in "+n)}${mb("airports in "+n,"Airports")}${mb("public transport in "+cap,"Public transport in "+cap)}</p></section>`;
      }catch(e){out.innerHTML=`<p class="msg">No country found for “${esc(q)}”. Check the spelling, or try the search box for a place. Countries without a hand-picked guide need an internet connection.</p>`}
    })();
  }
}

if(P==="place"){
  const q=(qs.get("q")||"").trim();
  hero("Search a place","Type any landmark, city or attraction and we’ll pull up its information.",q);
  if(q)(async()=>{
    out.innerHTML=`<p class="msg">Searching for ${esc(q)}…</p>`;
    try{
      const s=await (await fetch(wapi("list=search&srlimit=6&srsearch="+enc(q)))).json(),hits=s.query.search;
      if(!hits.length)throw 0;
      const t=hits[0].title,j=await (await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+enc(t.replace(/ /g,"_")))).json(),c=j.coordinates;
      let near="";
      if(c){const g=await (await fetch(wapi(`list=geosearch&gscoord=${c.lat}|${c.lon}&gsradius=10000&gslimit=9`))).json();
        const ns=g.query.geosearch.filter(x=>x.title!==t).slice(0,8);
        if(ns.length)near=`<section><h3>Nearby places</h3><ul class="list">${ns.map(x=>`<li><a href="place.html?q=${enc(x.title)}">${esc(x.title)}</a> <span class="msg">${(x.dist/1000).toFixed(1)} km away</span></li>`).join("")}</ul></section>`}
      const more=hits.slice(1).map(h=>`<li><a href="place.html?q=${enc(h.title)}">${esc(h.title)}</a></li>`).join("");
      out.innerHTML=`${j.thumbnail?`<img class="banner" src="${esc(j.thumbnail.source.replace(/\/\d+px-/,"/900px-"))}" alt="${esc(t)}">`:""}<div class="top"><h2>${esc(j.title)}</h2></div>${j.description?`<p class="note">${esc(j.description)}</p>`:""}<p>${esc(j.extract||"")}</p>
      <section><h3>Plan your visit</h3>${mb(t,"Open in Maps")}<a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${enc(t)}">Directions</a>${mb("hotels near "+t,"Hotels nearby")}${mb("public transport near "+t,"Transport nearby")}${j.content_urls?`<a class="btn" target="_blank" rel="noopener" href="${esc(j.content_urls.desktop.page)}">Read more on Wikipedia</a>`:""}</section>${near}${more?`<section><h3>Other matches</h3><ul class="list">${more}</ul></section>`:""}`;
    }catch(e){out.innerHTML=`<p class="msg">We couldn’t find “${esc(q)}”. Try a different spelling, or a more well-known name. Place search needs an internet connection.</p>`}
  })();
}

if(P==="contact"){
  head("Contact us","Questions or a country you’d like added? Send us a message.");
  out.innerHTML=`<form class="cform" id="cf" novalidate><label for="nm">Name</label><input id="nm"><div class="err" id="e1"></div><label for="em">Email</label><input id="em" type="email"><div class="err" id="e2"></div><label for="ms">Message</label><textarea id="ms" rows="5"></textarea><div class="err" id="e3"></div><button>Send message</button></form><p id="ok" class="note" hidden></p>`;
  $("cf").onsubmit=e=>{e.preventDefault();const nm=$("nm").value.trim(),em=$("em").value.trim(),ms=$("ms").value.trim();
    $("e1").textContent=nm?"":"Enter your name.";$("e2").textContent=/^\S+@\S+\.\S+$/.test(em)?"":"Enter a valid email address.";$("e3").textContent=ms.length>=10?"":"Write at least 10 characters.";
    if(nm&&/^\S+@\S+\.\S+$/.test(em)&&ms.length>=10){$("cf").hidden=true;$("ok").hidden=false;$("ok").textContent=`Thanks, ${nm}. Your message is ready to send.`}};
}