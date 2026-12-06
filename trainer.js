(()=> {
const area=document.getElementById("practiceArea"), target=document.getElementById("target"), start=document.getElementById("startPoint"), trail=document.getElementById("trail");
const instruction=document.getElementById("instruction"), feedback=document.getElementById("feedback");
const attemptsEl=document.getElementById("attempts"), avgEl=document.getElementById("avgError"), trendEl=document.getElementById("trend");
const storeKey="ffha_training_v1";
let stats=JSON.parse(localStorage.getItem(storeKey)||'{"errors":[],"overs":0}'), round=null, points=[], drawing=false;
function save(){localStorage.setItem(storeKey,JSON.stringify(stats));renderStats();}
function renderStats(){const n=stats.errors.length;attemptsEl.textContent=n;avgEl.textContent=n?Math.round(stats.errors.reduce((a,b)=>a+b,0)/n)+" px":"—";trendEl.textContent=n?(stats.overs/n*100>50?"Hay kéo quá":"Khá cân bằng"):"—";document.getElementById("aAttempts").textContent=n;document.getElementById("aError").textContent=n?Math.round(stats.errors.reduce((a,b)=>a+b,0)/n)+" px":"—";document.getElementById("aOver").textContent=n?Math.round(stats.overs/n*100)+"%":"0%";document.getElementById("aStability").textContent=n>=3?(Math.max(...stats.errors)-Math.min(...stats.errors)<25?"Ổn định tương đối":"Cần luyện thêm"):"Chưa đủ dữ liệu";}
function pos(el,x,y){el.style.left=x+"px";el.style.top=y+"px";el.style.display="block";}
function clearTrail(){trail.innerHTML="";}
function newRound(){const r=area.getBoundingClientRect(), w=r.width,h=r.height;const sx=w*.18,sy=h*.72,tx=w*.78,ty=h*.28;round={sx,sy,tx,ty,done:false};points=[];clearTrail();pos(start,sx,sy);pos(target,tx,ty);instruction.textContent="Vuốt từ chấm xanh về vòng tròn xanh lá";feedback.textContent="Hãy vuốt một lần liền mạch, không cần nhanh.";area.dataset.ready="1";}
function draw(){if(points.length<2)return;const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),p=document.createElementNS(ns,"polyline");p.setAttribute("points",points.map(v=>v.x+","+v.y).join(" "));p.setAttribute("fill","none");p.setAttribute("stroke","#20d9ef");p.setAttribute("stroke-width","3");p.setAttribute("stroke-linecap","round");p.setAttribute("stroke-linejoin","round");svg.appendChild(p);trail.innerHTML="";trail.appendChild(svg);}
function finish(){if(!round||round.done||points.length<2)return;round.done=true;const first=points[0],last=points[points.length-1],dx=last.x-round.tx,dy=last.y-round.ty,error=Math.hypot(dx,dy);const overshoot=(last.x-round.tx)*(round.tx-round.sx)+(last.y-round.ty)*(round.ty-round.sy)>0;stats.errors.push(Math.round(error));if(stats.errors.length>100)stats.errors.shift();if(overshoot)stats.overs++;save();const verdict=error<20?"Điểm dừng gần mục tiêu.":overshoot?"Có xu hướng kéo quá mục tiêu.":"Điểm dừng còn cách mục tiêu.";feedback.textContent=verdict+" Độ lệch: "+Math.round(error)+" px. Hãy thử lượt tiếp theo với thao tác đều hơn.";instruction.textContent="Hoàn thành lượt luyện tập";}
area.addEventListener("pointerdown",e=>{if(!round||round.done)return;const r=area.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;if(Math.hypot(x-round.sx,y-round.sy)>55){feedback.textContent="Bắt đầu gần chấm xanh để đo chính xác hơn.";return;}drawing=true;points=[{x,y}];area.setPointerCapture(e.pointerId);});
area.addEventListener("pointermove",e=>{if(!drawing)return;const r=area.getBoundingClientRect();points.push({x:e.clientX-r.left,y:e.clientY-r.top});draw();});
function end(){if(!drawing)return;drawing=false;finish();}
area.addEventListener("pointerup",end);area.addEventListener("pointercancel",end);
document.getElementById("newRound").addEventListener("click",newRound);
document.getElementById("resetStats").addEventListener("click",()=>{if(confirm("Xóa toàn bộ thống kê luyện tập trên thiết bị?")){stats={errors:[],overs:0};save();feedback.textContent="Đã xóa thống kê trên thiết bị.";newRound();}});
renderStats();
})();