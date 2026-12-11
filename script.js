const services = [
  {category:"TikTok",name:"TikTok Follows",detail:"Budget-friendly TikTok follows",tag:"CHEAPEST"},
  {category:"TikTok",name:"TikTok Followers — No Drop",detail:"No-drop followers with refill option",tag:"NO DROP"},
  {category:"TikTok",name:"TikTok Monetizable Followers",detail:"Monetizable follower option after update",tag:"MONETIZE"},
  {category:"TikTok",name:"TikTok Views — 100% Non Drop",detail:"100% non-drop views · Last 3 years zero issue",tag:"NON DROP"},
  {category:"TikTok",name:"TikTok Followers — Server 2",detail:"Alternative low-cost follower server",tag:"CHEAP"},
  {category:"TikTok",name:"TikTok Monetize Views",detail:"Views service for monetization goals",tag:"VIEWS"},
  {category:"TikTok",name:"TikTok Monetization Package",detail:"Views-only monetization package",tag:"VIEWS ONLY"},
  {category:"TikTok",name:"TikTok Likes — Cheap & Fast",detail:"Affordable likes with fast processing",tag:"FAST"},
  {category:"Instagram",name:"Instagram Followers",detail:"Non-drop followers with refill option",tag:"REFILL"},
  {category:"Instagram",name:"Instagram Likes",detail:"Likes for Instagram posts",tag:"POPULAR"},
  {category:"Instagram",name:"Instagram Views / Reels Views",detail:"Views for posts and Reels",tag:"REELS"},
  {category:"Instagram",name:"Instagram Comments",detail:"Comments for Instagram posts",tag:"ENGAGEMENT"},
  {category:"Facebook",name:"Facebook Followers",detail:"Follower services for Facebook profiles",tag:"GROWTH"},
  {category:"Facebook",name:"Facebook Page Likes / Followers",detail:"Page likes and follower options",tag:"PAGES"},
  {category:"Facebook",name:"Facebook Post Likes / Reactions",detail:"Post likes and reaction options",tag:"REACTIONS"},
  {category:"Facebook",name:"Facebook Video Views",detail:"Views for Facebook videos",tag:"VIEWS"},
  {category:"YouTube",name:"YouTube Subscribers",detail:"Subscriber service for YouTube channels",tag:"CHANNEL"},
  {category:"YouTube",name:"YouTube Views — Monetize / Non Drop",detail:"Ask for current monetization and non-drop options",tag:"VIEWS"},
  {category:"YouTube",name:"YouTube Likes",detail:"Likes for YouTube videos",tag:"ENGAGEMENT"},
  {category:"YouTube",name:"YouTube Watch Time",detail:"Watch-time service options",tag:"WATCH TIME"},
  {category:"Twitter / X",name:"Twitter / X Followers",detail:"Followers for your X profile",tag:"FOLLOWERS"},
  {category:"Twitter / X",name:"Twitter / X Likes",detail:"Likes for posts on X",tag:"LIKES"},
  {category:"Twitter / X",name:"Twitter / X Retweets / Views",detail:"Retweets and post views",tag:"REPOSTS"},
  {category:"Telegram",name:"Telegram Members",detail:"Members for Telegram groups and channels",tag:"MEMBERS"},
  {category:"Telegram",name:"Telegram Post Views",detail:"Views for Telegram posts",tag:"VIEWS"},
  {category:"Telegram",name:"Telegram Reactions",detail:"Reactions for Telegram posts",tag:"REACTIONS"}
];
const platformInfo = {
  "TikTok":{icon:"♪",className:"tiktok",desc:"Followers, views, likes & monetization services",glow:"#ff4b91"},
  "Instagram":{icon:"◎",className:"instagram",desc:"Followers, likes, Reels views & comments",glow:"#ec4899"},
  "Facebook":{icon:"f",className:"facebook",desc:"Page growth, post reactions & video views",glow:"#2785ff"},
  "YouTube":{icon:"▶",className:"youtube",desc:"Subscribers, views, likes & watch time",glow:"#ff253f"},
  "Twitter / X":{icon:"𝕏",className:"twitter",desc:"Followers, likes, retweets & views",glow:"#9da0b2"},
  "Telegram":{icon:"➤",className:"telegram",desc:"Members, post views & reactions",glow:"#27a9e8"}
};
const grid=document.getElementById("servicesGrid"),search=document.getElementById("serviceSearch"),tabs=document.getElementById("filterTabs"),empty=document.getElementById("emptyState"),count=document.getElementById("resultCount"),summary=document.getElementById("platformSummary");
let activeFilter="All";
const waBase="https://wa.me/923000851638?text=";
function orderMessage(name){
  const msg = name==="TikTok Follows" ? "Assalam o Alaikum Saad Bhai, Mujhe TikTok Followers Order Karne Hain." :
    name==="TikTok Followers — No Drop" ? "Assalam o Alaikum Saad Bhai, Mujhe TikTok Followers Order Karne Hain." :
    name==="TikTok Followers — Server 2" ? "Assalam o Alaikum Saad Bhai, Mujhe TikTok Followers Order Karne Hain." :
    name==="TikTok Monetizable Followers" ? "Assalam o Alaikum Saad Bhai, Mujhe TikTok Monetizable Followers Order Karne Hain." :
    "Assalam o Alaikum Saad Bhai, Mujhe "+name+" Order Karne Hain.";
  return waBase+encodeURIComponent(msg);
}
function render(){
  const term=search.value.trim().toLowerCase();
  const filtered=services.filter(s=>(activeFilter==="All"||s.category===activeFilter)&&[s.name,s.category,s.detail,s.tag].join(" ").toLowerCase().includes(term));
  grid.innerHTML=filtered.map(s=>{
    const p=platformInfo[s.category];
    return '<article class="service-card" style="--glow:'+p.glow+'"><div class="service-top"><span class="platform-icon '+p.className+'">'+p.icon+'</span><span class="service-label">'+s.category+' · '+s.tag+'</span></div><h3>'+s.name+'</h3><p>'+s.detail+'</p><div class="service-meta"><span>Price</span><strong>Price on WhatsApp</strong></div><a class="order-btn" href="'+orderMessage(s.name)+'" target="_blank" rel="noopener" aria-label="Order '+s.name+' on WhatsApp">Order Now <span>↗</span></a></article>';
  }).join("");
  empty.hidden=filtered.length!==0;
  count.textContent=filtered.length+" service"+(filtered.length===1?"":"s");
  const info=activeFilter==="All"?null:platformInfo[activeFilter];
  summary.querySelector(".platform-icon").className="platform-icon "+(info?info.className:"tiktok");
  summary.querySelector(".platform-icon").textContent=info?info.icon:"✦";
  summary.querySelector("strong").textContent=activeFilter==="All"?"All platforms":activeFilter;
  summary.querySelector("small").textContent=info?info.desc:"Explore every available service";
}
tabs.addEventListener("click",e=>{
  const btn=e.target.closest("[data-filter]");if(!btn)return;
  activeFilter=btn.dataset.filter;
  tabs.querySelectorAll(".filter-btn").forEach(b=>b.classList.toggle("active",b===btn));
  render();
});
search.addEventListener("input",render);
document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus();document.getElementById("services").scrollIntoView({behavior:"smooth"});}
  if(e.key==="Escape"&&document.activeElement===search){search.value="";render();search.blur();}
});
const menuToggle=document.getElementById("menuToggle"),navLinks=document.getElementById("navLinks");
menuToggle.addEventListener("click",()=>{
  const open=navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");
});
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{navLinks.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
render();