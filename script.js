const DATA_PATH = "data/";
let researchData = {directions:[]}, teamData = {groups:[]}, datasetData = {datasets:[]};
const initials = name => name.split(/\s+/).filter(Boolean).map(x=>x[0]).slice(0,2).join("").toUpperCase();
const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
async function loadJSON(file, fallback){try{const r=await fetch(DATA_PATH+file);if(!r.ok)throw new Error(r.status);return await r.json()}catch(e){console.warn(`Could not load ${file}`,e);return fallback}}
function renderResearch(id){
 const d=researchData.directions.find(x=>x.id===id)||researchData.directions[0]; if(!d)return;
 document.querySelectorAll(".research-tab").forEach(b=>{const active=b.dataset.direction===d.id;b.classList.toggle("selected",active);b.setAttribute("aria-selected",String(active))});
 document.getElementById("direction-title").textContent=d.title;
 document.getElementById("direction-description").textContent=d.description;
 const pubs=d.publications||[];document.getElementById("publication-count").textContent=`${pubs.length} PUBLICATION${pubs.length===1?"":"S"}`;
 document.getElementById("publication-list").innerHTML=pubs.length?pubs.map(p=>`<article class="publication"><h4 class="publication-title">${safe(p.title)}</h4><div class="publication-meta">${safe(p.authors)} · <span class="venue">${safe(p.venue)}</span></div>${p.url?`<div class="publication-links"><a href="${safe(p.url)}" target="_blank" rel="noopener">Paper / project ↗</a></div>`:""}</article>`).join(""):`<div class="empty-state">Publications for this direction are being curated. Please check back soon.</div>`;
}
function renderTeam(){
 const host=document.getElementById("team-content");
 host.innerHTML=teamData.groups.map(g=>`<section class="team-group"><div class="team-group-heading"><h3>${safe(g.title)}</h3><span>${(g.members||[]).length} ${g.members?.length===1?"member":"members"}</span></div><div class="team-grid">${(g.members||[]).map(m=>`<article class="person-card"><div class="avatar" aria-hidden="true">${safe(initials(m.name))}</div><div><strong>${safe(m.name)}</strong><small>${safe(m.role||"")}</small>${m.focus?`<small class="focus">${safe(m.focus)}</small>`:""}</div></article>`).join("")}</div></section>`).join("");
}
function renderDatasets(query=""){
 const host=document.getElementById("dataset-grid"),q=query.trim().toLowerCase();
 const items=(datasetData.datasets||[]).filter(d=>[d.name,d.description,d.category,...(d.modalities||[])].join(" ").toLowerCase().includes(q));
 document.getElementById("dataset-summary").textContent=`${items.length} ${items.length===1?"resource":"resources"} listed`;
 host.innerHTML=items.length?items.map(d=>`<article class="dataset-card"><div class="dataset-icon">D</div><h3>${safe(d.name)}</h3><p>${safe(d.description)}</p><div class="dataset-tags"><span>${safe(d.category||"Dataset")}</span>${(d.modalities||[]).map(t=>`<span>${safe(t)}</span>`).join("")}</div><div class="dataset-footer"><small>${safe(d.status||"Available")}${d.license?` · ${safe(d.license)}`:""}</small>${d.url?`<a href="${safe(d.url)}" target="_blank" rel="noopener">Access resource ↗</a>`:`<a href="mailto:songlin.xu@polyu.edu.hk?subject=Dataset%20Inquiry">Ask about access ↗</a>`}</div></article>`).join(""):`<div class="empty-state">No resources match your search.</div>`;
}
function setupNavigation(){
 const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".main-nav");
 toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});
 nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false")}));
 const sections=[...document.querySelectorAll("main section[id]")],links=[...document.querySelectorAll(".nav-link")];
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-30% 0px -60% 0px"});
 sections.forEach(s=>observer.observe(s));
}
(async function init(){
 [researchData,teamData,datasetData]=await Promise.all([loadJSON("research.json",{directions:[]}),loadJSON("team.json",{groups:[]}),loadJSON("datasets.json",{datasets:[]})]);
 document.querySelectorAll(".research-tab").forEach(b=>b.addEventListener("click",()=>renderResearch(b.dataset.direction)));
 renderResearch("integration");renderTeam();renderDatasets();
 document.getElementById("dataset-search").addEventListener("input",e=>renderDatasets(e.target.value));
 document.getElementById("year").textContent=new Date().getFullYear();setupNavigation();
})();