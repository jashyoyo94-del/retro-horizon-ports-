const discordMain="https://discord.gg/sFnVPsZaAM", gtaInvite="https://discord.gg/HV7uvS8s9w";
const team=[
["Ice Scream 1","Horror","Android","working"],["Ice Scream 2","Horror","Android","working"],["Ice Scream 3","Horror","Android","working"],["Ice Scream 4","Horror","Android","working"],["Ice Scream 5","Horror","Android","working"],["Ice Scream 6","Horror","Android","working"],["Ice Scream 7","Horror","Android","working"],["Ice Scream 8","Horror","Android","working"],["Evil Nun 1","Horror","Android","working"],["Evil Nun 2","Horror","Android","working"],["Mr. Meat 1","Horror","Android","working"],["Mr. Meat 2","Horror","Android","working"],["Kamala","Horror","Android","working"],["Soul Knight","Action / RPG","Android","working"],["Among Us","Party / Social","Multi-platform","working"],["Red Ball 4","Platformer","Android","working"],["Red Ball 5","Platformer","As listed by team","working"],["Level Devil","Platformer","Android / Web","working"],["GTA IV","Open-world action","PC","working"],["GTA Vice City Android","Open-world action","Android","working"]
];
const upcoming=[
["Brawl Stars","Action / Multiplayer","Mobile","upcoming"],["Overpeek","Action","TBC","upcoming"],["Command & Conquer: Generals","Strategy","PC","upcoming"],["Rhythm Heaven Fever","Rhythm","Wii","upcoming"],["Los Angeles Crimes","Sandbox / Action","Android","upcoming"],["Angelo and Deemon","Adventure","PC / Mobile","upcoming"],["Baldi's Basics 2","Horror","TBC","future"],["Indian Bikes Driving 3D","Driving","Android","future"],["Minecraft: Story Mode","Adventure","Multi-platform","future"],["Red Ball 5","Platformer","Future list entry","future"],["Talking Tom Family","Casual","Mobile","future"],["Dead Cells","Action / Roguelite","Multi-platform","future"],["Hades","Action / Roguelike","PC / Console","future"],["Fruit Ninja","Arcade","Mobile","future"],["Temple Run","Endless runner","Mobile","future"],["1FPS Strike","Shooter","TBC","future"],["CarX Street","Racing","Mobile / PC","future"],["GTA 5 Legacy","Open-world action","PC","future"],["Gorilla Attack Park","Action","TBC","future"]
];
const communityNames=["Diablo 2","Shadow Fight 3","Shadow Fight","Modern Combat 2","Modern Combat 5","Bottle Flip","GTA IV: San Andreas Mod","Mr. Meat 2","Super Mario Sunshine","Super Mario Wonderland","GTA United","Discord Client","Leo's Fortune","Iron Man","Hulk","Payback","Slender","Cut the Rope","Minecraft Dungeons","Spider Fighter 3","Real Racing 1"];
const community=communityNames.map(n=>[n,genreFor(n),"Various / not specified","community"]);
function genreFor(n){if(/GTA|Grand Theft/i.test(n))return"Open-world action";if(/Ice Scream|Evil Nun|Mr. Meat|Slender|Baldi/i.test(n))return"Horror";if(/Mario|Red Ball|Leo's Fortune|Cut the Rope/i.test(n))return"Platformer";if(/Racing|CarX|Real Racing|Bikes/i.test(n))return"Racing";if(/Diablo|Hades|Dead Cells|Shadow Fight|Spider Fighter/i.test(n))return"Action / RPG";if(/Modern Combat|Iron Man|Hulk|1FPS/i.test(n))return"Action";if(/Rhythm/i.test(n))return"Rhythm";if(/Brawl|Among Us/i.test(n))return"Multiplayer";return"Arcade / Other";}
const all=[...team,...upcoming,...community];
const steam={
"Among Us":"945360","Dead Cells":"588650","Hades":"1145360",
"Minecraft Dungeons":"1672970","GTA IV":"12210",
"GTA Vice City Android":"12110","GTA III Android":"12100",
"GTA 5 Legacy":"271590","Level Devil":"3242750"
};
// Individually matched artwork sources. Other titles keep their own designed fallback
// until a reliable, title-specific image source is added.
const artwork={
// Team-listed ports — Keplerians horror series
"Ice Scream 1":"https://granny1.io/data/image/Ice-Scream-1-Scary-Horror.png",
"Ice Scream 2":"https://media.plix.gg/flash/game-thumbs/ice-scream-horror-neighborhood-2/960.webp?v=1781780334943",
"Ice Scream 3":"https://androidik.net/uploads/posts/2020-03/5e79392304ef5_1.jpg",
"Ice Scream 4":"https://cdn-bgp.bluestacks.com/BGP/id/gametiles_com.keplerians.icescream4.jpg",
"Ice Scream 5":"https://i.ytimg.com/vi/pdeePI5tVo0/maxresdefault.jpg",
"Ice Scream 6":"https://i.ytimg.com/vi/0KeLdNzKIek/maxresdefault.jpg",
"Ice Scream 7":"https://dl.memuplay.com/new_market/img/com.keplerians.icescreamseven.icon.2022-12-18-10-17-39.png",
"Ice Scream 8":"https://img2.tapimg.net/post/images/7284cd30849a27cbf6f82fd443c4312f.png",
"Evil Nun 1":"https://cdn.mobygames.com/8b9a04b2-96ab-11ee-b93a-02420a00018c.webp",
"Evil Nun 2":"https://games.lol/wp-content/uploads/2023/05/evil-nun-2-pc-full-version.jpg",
"Mr. Meat 1":"https://games.lol/wp-content/uploads/2021/11/mr-meat-horror-pc-full-version.jpg",
"Mr. Meat 2":"https://cdn.devuego.es/portadas/mr-meat-2-prison-break.jpg",
"Kamala":"https://images.gamegator.net/co863t",

// Other team-listed ports
"Soul Knight":"https://rs.0.gaoshouyou.com/i/aa/fc/98aad219d1fcca0c8fefac81ef5eb3b9.jpg",
"Red Ball 4":"https://spacewaves-2.io/data/image/game/red-ball-4/red-ball-4.jpg",
"Red Ball 5":"https://media.plix.gg/flash/game-thumbs/red-ball-5/960.webp?v=1784414636307",

// Upcoming and future titles
"Brawl Stars":"https://img.skich.io/games/icons/a75907fc-a105-40b2-9293-f773efd2f210.jpg",
"Command & Conquer: Generals":"https://a.allegroimg.com/original/1163cb/a13f138540619ff636556c8978e2/Command-Conquer-Generals-PC-BOX-wersja-pudelkowa-gra-strategiczna",
"Rhythm Heaven Fever":"https://cdn11.bigcommerce.com/s-kzjsut/images/stencil/1280x1280/products/3243/24477/pa.210723.1__56912.1690231632.jpg?c=2",
"Los Angeles Crimes":"https://m.media-amazon.com/images/M/MV5BY2EyMzM2MTctZDFjZC00ZTgxLWFjZDEtNDQ4ODRkZWRjYzUwXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg",
"Angelo and Deemon":"https://images.stopgame.ru/games/logos/25140/angelo_and_deemon_one_hell_of_a_quest-square.jpg",
"Indian Bikes Driving 3D":"https://play-lh.googleusercontent.com/4GNlArCPZa_V_xF_A_LJ_AckFOJheAv-sOonWF3m2YXGcsiAbjnEe8ALX93h9EALRD0aeUknYGCHzqwzZoqhjG0=w240-h480",
"Minecraft: Story Mode":"https://products.eneba.games/resized-products/qbuzkwbj8kskaphzcfsr_350x200_2x-0.jpg",
"Talking Tom Family":"https://media.pocketgamer.biz/images/105446/73671/my-talking-tom-friends-art_s470.jpg",
"Fruit Ninja":"https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/bb/1f/88/bb1f88a4-1e36-5141-a8a7-4e4f29acb937/Placeholder.mill/1024x1024wd.png",
"Temple Run":"https://run3-online.io/data/image/game/temple-run/temple-run.png",
"CarX Street":"https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/de/bf/75/debf75f0-006e-8a62-981b-4c3a5b93d6c0/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/1920x1080ia-80.png",

// Community-listed projects
"Diablo 2":"https://cdn.mobygames.com/covers/9612638-diablo-ii-windows-front-cover.jpg",
"Shadow Fight 3":"https://cdn-www.bluestacks.com/bs-images/featured_com.nekki.shadowfight3.jpg",
"Shadow Fight":"https://cdn.mobygames.com/covers/9679896-shadow-fight-2-android-front-cover.png",
"Modern Combat 2":"https://mkt-web.gameloft.com/static/b23985a6e4482ed11b901fb96fccc339.jpg",
"Modern Combat 5":"https://images.blacknut.com/60224eff0457c021c5350640.jpg",
"Bottle Flip":"https://is3-ssl.mzstatic.com/image/thumb/Purple111/v4/b7/ef/bf/b7efbf78-12c1-ca12-a5f1-3d0a7e8bcae2/source/512x512bb.jpg",
"GTA IV: San Andreas Mod":"https://media.gtanet.com/images/5501-gta-iv-pc-boxart.jpg",
"Super Mario Sunshine":"https://www.powerupgaming.ca/cdn/shop/products/15327_front.jpg?v=1730900526",
"Super Mario Wonderland":"https://pbs.twimg.com/media/GE6KimMXIAATAMz.png",
"Discord Client":"https://www.gaahleri.com/cdn/shop/files/gaahleri_discord.png?v=1767846644&width=1000",
"Leo's Fortune":"https://gamespirit.org/image/leo%E2%80%99s-fortune/preload_mnl29_obloghka_leosfortune.jpg",
"Iron Man":"https://down-vn.img.susercontent.com/file/sg-11134201-23010-lfat2fnooumv2b",
"Hulk":"https://static.gamesmen.com.au/media/catalog/product/cache/57ddbad6affa8d28869fa47188b75842/x/b/xb3-incredible-hulk-new.jpg",
"Slender":"https://media.plix.gg/flash/game-thumbs/slender-the-eight-pages/960.webp?v=1784414636307",
"Cut the Rope":"https://fastly.mwm-storage.mwmcdn.com/raw_files/52f499ea-c30e-4d39-b874-ac7633b6f29a",
"Spider Fighter 3":"https://images.forfun.com/v2/fetch/4a/4af41a8249782723eca0760e4de51ad7.png",
"Real Racing 1":"https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co61n4.jpg",

// GTA catalogue and featured-project art
"GTA IV":"https://media.gtanet.com/images/5501-gta-iv-pc-boxart.jpg",
"GTA Vice City Android":"https://media.moddb.com/images/games/1/1/65/gta_Vice-city-cover.jpg",
"GTA III Android":"https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/12100/library_600x900.jpg",
"GTA 5 Legacy":"https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg"
};
const palettes=[["#4d2b77","#d05c9a"],["#183d72","#46a7d5"],["#3b286c","#8b6cf0"],["#155b62","#5cc9ae"],["#713b2f","#e49a5c"],["#29345f","#778be8"],["#5d315c","#ce76b5"],["#31513d","#91bb67"]];
const symbols={"Horror":"☠","Platformer":"◆","Action / RPG":"⚔","Open-world action":"▰","Party / Social":"●","Racing":"🏁","Driving":"↗","Strategy":"♟","Rhythm":"♫","Adventure":"◇","Arcade":"✦","Endless runner":"➜","Casual":"✿","Multiplayer":"✣"};
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function statusInfo(s){return s==="working"?["WORKING","working"]:s==="upcoming"?["COMING SOON","soon"]:s==="community"?["COMMUNITY LISTED","community"]:["FUTURE IDEA","future"];}
function makeFallbackCover(name,genre,palette){
 const symbol=symbols[genre]||"✦";
 const title=esc(name).replace(/&amp;/g,"&");
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900" viewBox="0 0 600 900">
 <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${palette[0]}"/><stop offset="1" stop-color="${palette[1]}"/></linearGradient><radialGradient id="r"><stop stop-color="#fff" stop-opacity=".32"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <rect width="600" height="900" fill="url(#g)"/><circle cx="450" cy="210" r="250" fill="url(#r)"/><circle cx="110" cy="730" r="230" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="3"/><path d="M0 610 L600 390 L600 900 L0 900Z" fill="#10112c" fill-opacity=".28"/><path d="M40 80 H560 M40 820 H560" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
 <text x="300" y="360" text-anchor="middle" font-family="Arial,sans-serif" font-size="100" fill="#fff" opacity=".9">${symbol}</text>
 <text x="300" y="520" text-anchor="middle" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#fff">${title}</text>
 <text x="300" y="580" text-anchor="middle" font-family="Arial,sans-serif" font-size="19" letter-spacing="4" fill="#fff" opacity=".85">${esc(genre.toUpperCase())}</text>
 <text x="300" y="850" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" letter-spacing="5" fill="#fff" opacity=".8">RETRO HORIZON</text></svg>`;
 return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
function cover(name,genre,index,large=false){
 const p=palettes[index%palettes.length],id=steam[name];
 const symbol=symbols[genre]||"✦";
 const fallback=makeFallbackCover(name,genre,p);
 const remote=artwork[name]||(id?`https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/${id}/library_600x900.jpg`:"");
 const initial=remote||fallback;
 const usedFallback=remote?"0":"1";
 const img=`<img loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="${esc(name)} game artwork" src="${initial}" data-fallback-src="${fallback}" data-used-fallback="${usedFallback}" onload="this.parentElement.classList.add('has-art')" onerror="if(this.dataset.usedFallback==='0'){this.dataset.usedFallback='1';this.src=this.dataset.fallbackSrc;}else{this.style.display='none';this.parentElement.classList.remove('has-art')}">`;
 const inner=`<div class="cover-art"><div><span class="symbol">${symbol}</span><b>${esc(name)}</b></div></div>`;
 return `<div class="cover" style="--c1:${p[0]};--c2:${p[1]}">${img}${inner}<span class="cover-label">RH / PORTS</span></div>`;
}
function card(item,index){const [name,genre,platform,status]=item,st=statusInfo(status);let credit=status==="community"?"Community listing · Developer not verified":status==="working"?"Retro Horizon team list":"Unconfirmed project";let desc=status==="working"?"Listed as currently working by the team.":status==="community"?"Community-listed project; development credit is not assigned here.":"A planned or possible project. Release is not confirmed.";return `<article class="card" data-name="${esc(name.toLowerCase())}" data-genre="${esc(genre)}" data-status="${status}">${cover(name,genre,index)}<div class="card-body"><div class="card-top"><h3>${esc(name)}</h3><span class="badge ${st[1]}">${st[0]}</span></div><div class="meta">${esc(genre)} · ${esc(platform)}</div><p class="description">${desc}</p><div class="card-foot"><span class="credit">${credit}</span><span>NO DOWNLOAD</span></div></div></article>`;}
function renderList(el,items,offset=0){el.innerHTML=items.length?items.map((x,i)=>card(x,i+offset)).join(""):`<div class="empty">No matching projects. Try another search or clear the filters.</div>`;}
renderList(document.getElementById("workingGrid"),team);
renderList(document.getElementById("upcomingGrid"),upcoming,team.length);
renderList(document.getElementById("communityGrid"),community,team.length+upcoming.length);
document.getElementById("totalCount").textContent=all.length;
document.getElementById("workingCount").textContent=team.length;
document.getElementById("upcomingCount").textContent=upcoming.length;
const genres=[...new Set(all.map(x=>x[1]))].sort(),genreSelect=document.getElementById("genreFilter");
genres.forEach(g=>{let o=document.createElement("option");o.value=g;o.textContent=g;genreSelect.appendChild(o)});
const search=document.getElementById("searchInput"),statusSelect=document.getElementById("statusFilter");
function filter(){const q=search.value.trim().toLowerCase(),s=statusSelect.value,g=genreSelect.value;let results=all.filter(x=>(!q||x[0].toLowerCase().includes(q)||x[1].toLowerCase().includes(q)||x[2].toLowerCase().includes(q))&&(s==="all"||x[3]===s)&&(g==="all"||x[1]===g));renderList(document.getElementById("catalogueGrid"),results);document.getElementById("resultCount").textContent=`${results.length} ${results.length===1?"entry":"entries"}`;document.querySelectorAll("[data-quick]").forEach(b=>b.classList.toggle("active",b.dataset.quick===s));}
[search,statusSelect,genreSelect].forEach(el=>el.addEventListener("input",filter));
document.querySelectorAll("[data-quick]").forEach(b=>b.addEventListener("click",()=>{statusSelect.value=b.dataset.quick;filter()}));
const gtaItems=[
["GTA IV","WORKING","PC","working","https://media.gtanet.com/images/5501-gta-iv-pc-boxart.jpg","GTA IV — JOIN PROJECT"],
["GTA Vice City Android","WORKING","Android","working","https://media.moddb.com/images/games/1/1/65/gta_Vice-city-cover.jpg",""],
["GTA III Android","COMING SOON","Android","upcoming","https://cdn.cloudflare.steamstatic.com/steam/apps/12100/library_600x900.jpg",""],
["GTA Vice City Stories PSP","COMING SOON","PSP","upcoming","https://images.launchbox-app.com/65f4a05c-5187-4d33-85ec-57ef5fc801bc.png",""],
["GTA 5 Legacy","FUTURE PORT","PC","future","https://cdn.cloudflare.steamstatic.com/steam/apps/271590/library_600x900.jpg","GTA 5 — JOIN PROJECT"]
];
document.getElementById("gtaGrid").innerHTML=gtaItems.map((x,i)=>{let p=palettes[(i+2)%palettes.length],badge=x[1]==="WORKING"?"working":x[1]==="COMING SOON"?"soon":"future",fallback=makeFallbackCover(x[0],"Open-world action",p);return `<article class="gta-card" style="--c1:${p[0]};--c2:${p[1]}">${x[4]?`<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="${x[4]}" alt="${esc(x[0])} promotional artwork" onerror="if(this.dataset.fallback!=='1'){this.dataset.fallback='1';this.src='${fallback}'}else{this.remove()}">`:`<img loading="lazy" src="${fallback}" alt="${esc(x[0])} cover artwork">`}<div class="gta-content"><span class="badge ${badge}">${x[1]}</span><h3>${esc(x[0])}</h3><p>${esc(x[2])} · ${x[3]==="working"?"Listed as working":x[3]==="upcoming"?"Unconfirmed upcoming entry":"Future possibility"}</p>${x[5]?`<a class="join" href="${gtaInvite}" target="_blank" rel="noopener">${x[5]} ↗</a>`:""}</div></article>`}).join("");
document.getElementById("menuBtn").addEventListener("click",()=>{const nav=document.querySelector(".navlinks");const open=nav.style.display==="flex";nav.style.cssText=open?"":"display:flex;position:absolute;top:65px;left:0;right:0;padding:18px 24px;background:#fff;flex-direction:column;align-items:flex-start;border-bottom:1px solid #eee;box-shadow:0 12px 20px #2221";});
