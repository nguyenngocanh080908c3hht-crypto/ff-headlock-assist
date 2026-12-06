document.querySelectorAll("[data-go]").forEach(btn=>btn.addEventListener("click",()=>{const el=document.getElementById(btn.dataset.go);if(el)el.scrollIntoView({behavior:"smooth",block:"start"});}));
if("serviceWorker" in navigator && location.protocol.startsWith("http")){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
