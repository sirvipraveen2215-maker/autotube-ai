const $=id=>document.getElementById(id);
let selectedFile=null;
$("videoFile").addEventListener("change",e=>{
  selectedFile=e.target.files[0]||null;
  $("fileTitle").textContent=selectedFile?selectedFile.name:"Choose a video";
  $("fileInfo").textContent=selectedFile?`${(selectedFile.size/1024/1024).toFixed(1)} MB · selected locally`:"MP4, MOV or WebM · demo selection only";
});
function getJobs(){try{return JSON.parse(localStorage.getItem("autotube_jobs")||"[]")}catch{return []}}
function saveJobs(j){localStorage.setItem("autotube_jobs",JSON.stringify(j));render()}
function render(){
  const jobs=getJobs(); const el=$("jobs");
  if(!jobs.length){el.innerHTML='<p class="muted empty">No jobs yet. Select a video to create your first demo job.</p>';return}
  el.innerHTML=jobs.map(j=>`<div class="job"><div><b>${escapeHtml(j.name)}</b><small>${j.format} · ${j.count} clips · ${j.date}</small></div><span class="state">Demo queued</span></div>`).join("");
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("createBtn").addEventListener("click",()=>{
  if(!selectedFile){$("notice").textContent="Please choose a video first.";return}
  const jobs=getJobs();jobs.unshift({name:selectedFile.name,format:$("format").value,count:$("count").value,date:new Date().toLocaleString()});
  saveJobs(jobs.slice(0,10));$("notice").textContent="Demo job created. This starter does not upload or process the selected video.";
});
$("clearBtn").addEventListener("click",()=>{localStorage.removeItem("autotube_jobs");render()});
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
render();
