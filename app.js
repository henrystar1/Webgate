const $ = (id) => document.getElementById(id);
const STORAGE_KEY = "webgate-favorites-v1";
const defaults = [
  {name:"Wikipedia",url:"https://www.wikipedia.org",icon:"W",desc:"Freies Wissen"},
  {name:"Example",url:"https://example.com",icon:"E",desc:"Beispielwebsite"},
  {name:"OpenStreetMap",url:"https://www.openstreetmap.org",icon:"⌖",desc:"Karten"},
  {name:"Internet Archive",url:"https://archive.org",icon:"A",desc:"Digitale Bibliothek"}
];
const state = {tabs:[],active:0,favorites:loadFavorites()};

function loadFavorites(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}}
function saveFavorites(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state.favorites))}
function host(url){try{return new URL(url).hostname.replace(/^www\./,"")}catch{return "Webseite"}}
function active(){return state.tabs[state.active]}
function normalize(raw){
  let value=raw.trim(); if(!value)return "";
  if(!/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(value) && value.includes(".") && !value.includes(" ")) value="https://"+value;
  else if(!/^https?:\/\//i.test(value)) value="https://www.google.com/search?q="+encodeURIComponent(value);
  try{const u=new URL(value);if(!["http:","https:"].includes(u.protocol))return "";return u.href}catch{return ""}
}
function makeTab(){state.tabs.push({id:Date.now()+Math.random(),url:"",title:"Neuer Tab",history:[],index:-1});state.active=state.tabs.length-1;render()}
function navigate(raw){
  const url=normalize(raw);if(!url){alert("Bitte gib eine gültige http- oder https-Adresse ein.");return}
  const t=active();t.history=t.history.slice(0,t.index+1);t.history.push(url);t.index++;t.url=url;t.title=host(url);render();loadFrame(url)
}
function loadFrame(url){
  $("welcome").classList.add("hidden");$("viewer").classList.remove("hidden");$("frameNote").classList.add("hidden");
  $("currentUrl").textContent=url;$("address").value=url;$("siteFrame").src=url;
}
function showHome(){const t=active();t.url="";t.title="Neuer Tab";t.history=[];t.index=-1;render()}
function renderTabs(){
  $("tabStrip").innerHTML="";
  state.tabs.forEach((t,i)=>{
    const el=document.createElement("button");el.className="tab"+(i===state.active?" active":"");
    const name=document.createElement("span");name.className="tab-name";name.textContent=t.title;
    const close=document.createElement("span");close.className="tab-close";close.textContent="×";
    close.onclick=e=>{e.stopPropagation();state.tabs.splice(i,1);if(!state.tabs.length){makeTab();return}state.active=Math.min(state.active,state.tabs.length-1);render()};
    el.append(name,close);el.onclick=()=>{state.active=i;render()};$("tabStrip").append(el);
  });
}
function renderFavorites(){
  $("favorites").innerHTML="";$("quickGrid").innerHTML="";
  [...defaults,...state.favorites].forEach(item=>{
    const side=document.createElement("button");side.className="favorite";side.textContent="◇  "+item.name;side.onclick=()=>navigate(item.url);$("favorites").append(side);
    const card=document.createElement("button");card.className="quick-card";
    const icon=document.createElement("span");icon.className="quick-icon";icon.textContent=item.icon||"↗";
    const title=document.createElement("strong");title.textContent=item.name;
    const desc=document.createElement("small");desc.textContent=item.desc||host(item.url);
    card.append(icon,title,desc);card.onclick=()=>navigate(item.url);$("quickGrid").append(card);
  });
}
function render(){
  renderTabs();renderFavorites();const t=active();$("address").value=t.url;
  if(t.url){$("welcome").classList.add("hidden");$("viewer").classList.remove("hidden");$("frameNote").classList.remove("hidden");$("siteFrame").src=t.url;$("currentUrl").textContent=t.url}
  else{$("viewer").classList.add("hidden");$("welcome").classList.remove("hidden")}
}
function external(){if(active().url)window.open(active().url,"_blank","noopener,noreferrer")}
$("addressForm").onsubmit=e=>{e.preventDefault();navigate($("address").value)};
$("heroForm").onsubmit=e=>{e.preventDefault();navigate($("heroAddress").value)};
$("newTab").onclick=makeTab;$("homeButton").onclick=showHome;
$("back").onclick=()=>{const t=active();if(t.index>0){t.index--;t.url=t.history[t.index];render()}};
$("forward").onclick=()=>{const t=active();if(t.index<t.history.length-1){t.index++;t.url=t.history[t.index];render()}};
$("reload").onclick=()=>{if(active().url)loadFrame(active().url)};
$("bookmark").onclick=()=>{
  const t=active();if(!t.url)return;
  const name=prompt("Name des Favoriten:",host(t.url));
  if(name){state.favorites.push({name,url:t.url,icon:"☆",desc:"Eigener Favorit"});saveFavorites();renderFavorites()}
};
$("addFavorite").onclick=()=>{
  const raw=prompt("Website-Adresse:");if(!raw)return;
  const url=normalize(raw);if(!url){alert("Ungültige Adresse.");return}
  const name=prompt("Name:",host(url))||host(url);
  state.favorites.push({name,url,icon:"☆",desc:"Eigener Favorit"});saveFavorites();renderFavorites()
};
$("openExternal").onclick=external;$("noteExternal").onclick=external;
$("siteFrame").addEventListener("load",()=>{$("frameNote").classList.remove("hidden")});
makeTab();