const videoProjects = [
 {platform:"Instagram",url:"https://www.instagram.com/p/DfiQekhJUXK/?hl=es",display:"3 M"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/880960098342061",display:"2 M"},
 {platform:"TikTok",url:"https://www.tiktok.com/@fabriyrochiiok/video/7635343919722614034",display:"1,3 M"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/936591288703416",display:"980 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1276512727580403",display:"950 mil"},
 {platform:"TikTok",url:"https://www.tiktok.com/@gabiedicion/video/7578943813582884107",display:"650 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1964958438222788",display:"570 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1552016613308696",display:"430 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1931829874163564",display:"420 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/2150690232177893",display:"350 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/share/v/1CiePfJpyo/",display:"300 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/3600492336775729",display:"300 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1530327032227866",display:"170 mil"},
 {platform:"Facebook",url:"https://www.facebook.com/reel/1589257846043083",display:"150 mil"},
 {platform:"TikTok",url:"https://www.tiktok.com/@gabiedicion/video/7618713523740249351",display:"100 mil"}
];
const grid=document.getElementById("video-grid");
let page=0;
const pageSize=4;
function embedUrl(item){
 const tiktok=item.url.match(/video\/(\d+)/);
 if(item.platform==="TikTok"&&tiktok)return "https://www.tiktok.com/player/v1/"+tiktok[1]+"?controls=1";
 if(item.platform==="Instagram"){
  const match=item.url.match(/\/p\/([^/?]+)/);
  if(match)return "https://www.instagram.com/p/"+match[1]+"/embed";
 }
 return "https://www.facebook.com/plugins/video.php?href="+encodeURIComponent(item.url)+"&show_text=false&width=320";
}
function renderPage(){
 const start=page*pageSize;
 grid.innerHTML=videoProjects.slice(start,start+pageSize).map((item,index)=>{
  const number=String(start+index+1).padStart(2,"0");
  return '<article class="work__item"><a class="work__card" href="'+item.url+'" target="_blank" rel="noopener noreferrer" aria-label="Abrir video de '+item.platform+' con '+item.display+' visualizaciones"><div class="work__poster work__poster--'+item.platform.toLowerCase()+'"><span class="work__views">'+item.display+' views</span><span class="work__poster-index">'+number+'</span><span class="work__play" aria-hidden="true">▶</span><span class="work__poster-platform">'+item.platform+'</span><span class="work__poster-hint">VER VIDEO ↗</span></div></a><div class="work__item-footer"><span class="work__platform">'+item.platform+'</span><a class="work__open" href="'+item.url+'" target="_blank" rel="noopener noreferrer">Ver publicación ↗</a></div></article>';
 }).join("");
 document.getElementById("page-label").textContent=String(start+1).padStart(2,"0")+" — "+String(Math.min(start+pageSize,videoProjects.length)).padStart(2,"0");
 document.getElementById("videos-prev").disabled=page===0;
 document.getElementById("videos-next").disabled=start+pageSize>=videoProjects.length;
}
document.getElementById("videos-prev").addEventListener("click",()=>{if(page>0){page--;renderPage();}});
document.getElementById("videos-next").addEventListener("click",()=>{if((page+1)*pageSize<videoProjects.length){page++;renderPage();}});
document.getElementById("year").textContent=new Date().getFullYear();
renderPage();