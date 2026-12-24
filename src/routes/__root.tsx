import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";
import { APP_BUILD } from "@/lib/zikr/build";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "color-scheme", content: "dark" },
      { name: "theme-color", content: "#000000" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1, viewport-fit=cover",
      },
      { title: "Zikr" },
      { name: "description", content: "Спокойное поминание Аллах1а. Онлайн счетчик зикра с рейтингом." },
      { property: "og:description", content: "Спокойное поминание Аллах1а. Онлайн счетчик зикра с рейтингом." },
      { name: "zikr-build", content: APP_BUILD },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black" },
      { name: "apple-mobile-web-app-title", content: "Zikr" },
      { name: "application-name", content: "Zikr" },
      { property: "og:site_name", content: "Zikr" },
      { name: "format-detection", content: "telephone=no" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="ru" data-theme="black" suppressHydrationWarning>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: "html{background:#000!important;color-scheme:dark;-webkit-text-size-adjust:100%;text-size-adjust:100%;width:100%;height:100%;min-height:100%;overflow:hidden}html,body{margin:0;padding:0;background:#000!important;color:#f7f3ea;overflow:hidden;overscroll-behavior:none;width:100%}body{position:fixed;inset:0;height:100%;min-height:100%;max-height:100%;background:#000!important}.bismillah-splash{position:absolute;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;width:100%;height:100%;margin:0;padding:0;overflow:hidden;background:#000!important;color:#f7f3ea}.bismillah-words{position:relative;z-index:2;margin:0;max-width:18rem;text-align:center;font:700 2rem/1.85 'Geeza Pro','Times New Roman',serif;color:#f7f3ea}.app-frame{position:relative;z-index:1;height:100%;min-height:100%;max-height:100%;overflow:hidden}.app-column{visibility:visible}html.app-go .bismillah-splash{display:none;pointer-events:none}",
          }}
        />
        <HeadContent />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){function cut(){var n=document.querySelectorAll('script[src*=\"grok.com\"],script[src*=\"extensions.js\"]');for(var i=0;i<n.length;i++)if(n[i].parentNode)n[i].parentNode.removeChild(n[i]);}cut();var android=/Android/i.test(navigator.userAgent||'');var ios=/iPhone|iPad|iPod/i.test(navigator.userAgent||'');var root=document.documentElement;var passes=[[\"108vw\",\"8vh\",\"-36vw\",\"40vh\",\"-16deg\"],[\"112vw\",\"2vh\",\"-40vw\",\"16vh\",\"-8deg\"],[\"100vw\",\"-8vh\",\"-30vw\",\"58vh\",\"-28deg\"],[\"-40vw\",\"10vh\",\"112vw\",\"38vh\",\"-158deg\"],[\"-36vw\",\"-4vh\",\"108vw\",\"52vh\",\"-143deg\"],[\"-42vw\",\"32vh\",\"110vw\",\"64vh\",\"-155deg\"],[\"30vw\",\"-18vh\",\"64vw\",\"114vh\",\"-97deg\"],[\"72vw\",\"-16vh\",\"34vw\",\"114vh\",\"-81deg\"],[\"10vw\",\"-14vh\",\"80vw\",\"110vh\",\"-106deg\"],[\"90vw\",\"-12vh\",\"16vw\",\"110vh\",\"74deg\"]];var pass=passes[(Math.random()*passes.length)|0];function unitPx(v,axis){var n=parseFloat(v)||0;var s=axis==='x'?(window.innerWidth||390):(window.innerHeight||800);return Math.round(n/100*s)+'px'}root.style.setProperty(\"--pass-x\",unitPx(pass[0],'x'));root.style.setProperty(\"--pass-y\",unitPx(pass[1],'y'));root.style.setProperty(\"--pass-x2\",unitPx(pass[2],'x'));root.style.setProperty(\"--pass-y2\",unitPx(pass[3],'y'));root.style.setProperty(\"--pass-rot\",pass[4]);if(android)root.setAttribute('data-os','android');if(ios)root.setAttribute('data-os','ios');var probe=null;var locked=0;var lockedW=window.innerWidth||0;function stand(){return window.navigator.standalone===true||window.matchMedia('(display-mode: standalone)').matches||window.matchMedia('(display-mode: fullscreen)').matches}function large(){if(!android)return 0;if(!probe){probe=document.createElement('div');probe.style.cssText='position:fixed;left:0;top:0;height:100lvh;width:0;visibility:hidden;pointer-events:none';document.documentElement.appendChild(probe)}var n=probe.getBoundingClientRect().height;return n>120?n:0}function measure(){var vv=window.visualViewport;var ih=window.innerHeight||0;var vh=vv&&vv.height?vv.height:0;var top=0;var h;if(ios&&!stand()){h=vh||ih;top=vv&&typeof vv.offsetTop==='number'?vv.offsetTop:0}else if(ios){h=Math.max(ih,vh||0);if(h<400&&window.screen){var sh=window.screen.height||0;if(sh>h&&sh<1400)h=sh}}else{h=vh||ih}if(h<120)return null;return {h:Math.round(h),top:Math.round(top)}}function apply(){var box=measure();if(!box)return;locked=box.h;lockedW=window.innerWidth||0;root.style.setProperty('--app-h',box.h+'px');root.style.setProperty('--screen-h',box.h+'px');root.style.setProperty('--screen-w',(lockedW||window.innerWidth||390)+'px');root.style.setProperty('--rise-y',Math.round(box.h*-0.3)+'px');document.body.style.setProperty('top',box.top+'px','important');document.body.style.setProperty('bottom','auto','important');document.body.style.setProperty('height',box.h+'px','important');document.body.style.setProperty('min-height','0px','important');document.body.style.setProperty('max-height',box.h+'px','important');document.body.style.setProperty('background','#000','important');root.style.setProperty('background','#000','important');root.style.setProperty('height',box.h+'px','important')}apply();window.addEventListener('orientationchange',function(){setTimeout(apply,160)});window.addEventListener('resize',apply);if(window.visualViewport){window.visualViewport.addEventListener('resize',apply);window.visualViewport.addEventListener('scroll',apply)}setTimeout(apply,400);setTimeout(apply,1200);window.addEventListener('beforeinstallprompt',function(e){window.__zikrInstall=e;window.dispatchEvent(new Event('zikr-install'))})})();",
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
var last=0;
function allowScreen(){
  try{var raw=localStorage.getItem("nur-zikr-v1");if(!raw)return true;var s=JSON.parse(raw).state;return !s||s.screenTap!==false}catch(e){return true}
}
function hitOrb(x,y){
  var node=document.querySelector(".orb");if(!node)return false;
  var r=node.getBoundingClientRect();
  var dx=x-(r.left+r.width/2),dy=y-(r.top+r.height/2),rad=Math.min(r.width,r.height)/2+28;
  return dx*dx+dy*dy<=rad*rad;
}
window.addEventListener("pointerdown",function(e){
  if(document.querySelector(".sheet, .names-sheet, .celebrate"))return;if(document.querySelector(".bismillah-splash")&&!document.documentElement.classList.contains("app-go"))return;
  if(!document.querySelector(".orb"))return;
  if(e.pointerType==="mouse"&&e.button!==0)return;
  var now=Date.now();if(now-last<300)return;
  var onOrb=hitOrb(e.clientX,e.clientY);
  var t=e.target;
  var blocked=t&&t.closest&&t.closest("button,a,input,textarea,.scroll-x,.side-slider,nav,header,.history-screen");
  if(!onOrb&&(!allowScreen()||blocked))return;
  last=now;
  if(window.__zikrLive&&window.__zikrPress){window.__zikrPress();return}
  window.__zikrEarly=(window.__zikrEarly||0)+1;
  var orb=document.querySelector(".orb");
  if(orb){orb.classList.add("orb-hit");setTimeout(function(){orb.classList.remove("orb-hit")},140)}
},true);
})();`,
          }}
        />
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
