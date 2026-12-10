module.exports=[26476,a=>{"use strict";var b=a.i(87924),c=a.i(72131),d=a.i(29711),e=a.i(81783),f=a.i(35112),g=a.i(9661),h=a.i(81594),i=a.i(12048);let j=(0,c.createContext)({open:()=>{}}),k=()=>(0,c.useContext)(j);function l({children:a}){let[e,k]=(0,c.useState)(null),[m,n]=(0,c.useState)(0),[o,p]=(0,c.useState)(0),[q,r]=(0,c.useState)(!1),{transitionTo:s}=(0,i.usePageTransition)(),t=(0,c.useRef)(null),u=(0,c.useRef)(null),v=(0,c.useRef)(null),w=(0,c.useRef)(null),x=(0,c.useRef)(null),y=(0,c.useRef)(null),z=(0,c.useRef)(null),A=(0,c.useRef)(null),B=(0,c.useRef)(!1),C=(0,c.useCallback)(a=>{A.current=a.origin?a.origin.getBoundingClientRect():null,n(a.index??0),p(0),r(!1),k(a)},[]),D=(0,c.useCallback)(a=>{k(b=>{if(!b||b.items.length<=1)return b;let c=b.items.length;return p(a),n(b=>(b+a+c)%c),b})},[]);(0,c.useEffect)(()=>{if(!e)return;let a=t.current,b=u.current;a.open||a.showModal(),(0,d.j)(),document.documentElement.style.overflow="hidden",h.f.fromTo(v.current,{autoAlpha:0},{autoAlpha:1,duration:.38,ease:"power2.out"}),y.current&&h.f.fromTo(y.current,{autoAlpha:0,scale:.78,rotate:-45},{autoAlpha:1,scale:1,rotate:0,duration:.46,delay:.1,ease:"power3.out",clearProps:"transform"}),w.current&&h.f.fromTo(w.current,{autoAlpha:0,x:-26},{autoAlpha:1,x:0,duration:.48,delay:.12,ease:"power3.out",clearProps:"transform"}),x.current&&h.f.fromTo(x.current,{autoAlpha:0,x:26},{autoAlpha:1,x:0,duration:.48,delay:.12,ease:"power3.out",clearProps:"transform"});let c=A.current,f=b.getBoundingClientRect();if(c&&f.width>40&&f.height>40){let a=Math.min(.92,Math.max(.24,Math.min(c.width/f.width,c.height/f.height)));h.f.fromTo(b,{x:c.left+c.width/2-(f.left+f.width/2),y:c.top+c.height/2-(f.top+f.height/2),scale:a,autoAlpha:.65},{x:0,y:0,scale:1,autoAlpha:1,duration:.56,ease:"power3.out"})}else h.f.fromTo(b,{autoAlpha:0,scale:.92,y:14},{autoAlpha:1,scale:1,y:0,duration:.44,ease:"power3.out"})},[e]);let E=e?.items[m],F=E?.href||e?.href,G=!!(e?.viewCursorRedirect&&F),H=!!(F&&F.startsWith("/"));(0,c.useEffect)(()=>{if(!G)return;let a=u.current,b=z.current;if(!a||!b||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let c={x:0,y:0,s:.4},d={x:0,y:0,s:.4},e=0,f=!1,g=performance.now(),h=()=>{b.style.transform=`translate3d(${d.x.toFixed(2)}px, ${d.y.toFixed(2)}px, 0px) scale(${d.s.toFixed(3)})`},i=a=>{let b=Math.min(.05,(a-g)/1e3);g=a;let j=Math.hypot(c.x-d.x,c.y-d.y),k=Math.abs(c.s-d.s),l=1-Math.exp(-16*b),m=1-Math.exp(-14*b);d.x+=(c.x-d.x)*l,d.y+=(c.y-d.y)*l,d.s+=(c.s-d.s)*m,h(),e=f||j>.5||k>.01?requestAnimationFrame(i):0},j=a=>a instanceof HTMLElement&&!!a.closest("button"),k=b=>{let d=a.getBoundingClientRect();c.x=Math.min(d.width,Math.max(0,b.clientX-d.left)),c.y=Math.min(d.height,Math.max(0,b.clientY-d.top))},l=a=>{if(k(a),j(a.target)){f=!1,c.s=.4,r(!1);return}f=!0,d.x=c.x,d.y=c.y,d.s=.4,c.s=1,h(),r(!0),e||(g=performance.now(),e=requestAnimationFrame(i))},m=a=>{k(a),j(a.target)?f&&(f=!1,c.s=.4,r(!1)):f||(f=!0,c.s=1,r(!0)),e||(g=performance.now(),e=requestAnimationFrame(i))},n=()=>{f=!1,c.s=.4,r(!1),e||(g=performance.now(),e=requestAnimationFrame(i))};return a.addEventListener("pointerenter",l),a.addEventListener("pointermove",m),a.addEventListener("pointerleave",n),()=>{cancelAnimationFrame(e),a.removeEventListener("pointerenter",l),a.removeEventListener("pointermove",m),a.removeEventListener("pointerleave",n)}},[e,G]);let I=(0,c.useCallback)(()=>{if(!e||B.current)return;B.current=!0,r(!1);let a=u.current,b=a.getBoundingClientRect(),c=A.current,f=()=>{t.current?.close(),document.documentElement.style.overflow="",(0,d.p)(),B.current=!1,k(null)};if(h.f.to(v.current,{autoAlpha:0,duration:.36,ease:"power2.inOut"}),y.current&&h.f.to(y.current,{autoAlpha:0,scale:.8,duration:.24,ease:"power2.in"}),w.current&&h.f.to(w.current,{autoAlpha:0,x:-20,duration:.24,ease:"power2.in"}),x.current&&h.f.to(x.current,{autoAlpha:0,x:20,duration:.24,ease:"power2.in"}),c&&b.width>40&&b.height>40){let d=Math.min(.92,Math.max(.24,Math.min(c.width/b.width,c.height/b.height)));h.f.to(a,{x:c.left+c.width/2-(b.left+b.width/2),y:c.top+c.height/2-(b.top+b.height/2),scale:d,autoAlpha:0,duration:.42,ease:"power3.inOut",onComplete:f})}else h.f.to(a,{autoAlpha:0,scale:.94,duration:.32,ease:"power2.in",onComplete:f})},[e]);(0,c.useEffect)(()=>{if(!e)return;let a=e.items.length,b=b=>{"Escape"===b.key&&(b.preventDefault(),I()),a>1&&"ArrowRight"===b.key&&D(1),a>1&&"ArrowLeft"===b.key&&D(-1)};return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[e,I,D]),(0,c.useEffect)(()=>{if(!e?.autoPlayMs||e.items.length<=1)return;let a=window.setTimeout(()=>{D(1)},e.autoPlayMs);return()=>window.clearTimeout(a)},[e,m,D]),(0,c.useEffect)(()=>{if(!e||e.items.length<=1)return;let a=e.items.length;[e.items[(m+1)%a]?.src,e.items[(m-1+a)%a]?.src].forEach(a=>{a&&(new window.Image().src=a)})},[e,m]);let J=(0,c.useCallback)(a=>{r(!1),s(a,{label:"/about"===a?"About Me":void 0,onCovered:()=>{t.current?.close(),document.documentElement.style.overflow="",(0,d.p)(),B.current=!1,k(null)}})},[s]);return(0,b.jsxs)(j.Provider,{value:{open:C},children:[a,e&&(0,f.createPortal)((0,b.jsxs)("dialog",{ref:t,className:g.default.dialog,"data-lenis-prevent":!0,onCancel:a=>{a.preventDefault(),I()},"aria-label":e.caption||E?.alt||"Media viewer",children:[(0,b.jsx)("div",{ref:v,className:g.default.backdrop,onClick:I}),(0,b.jsx)("button",{ref:y,type:"button",className:g.default.close,onClick:I,"aria-label":"Close",children:(0,b.jsxs)("span",{className:g.default.closeLines,"aria-hidden":"true",children:[(0,b.jsx)("span",{}),(0,b.jsx)("span",{})]})}),e.items.length>1&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("button",{ref:w,type:"button",className:`${g.default.nav} ${g.default.prev}`,onClick:()=>D(-1),"aria-label":"Previous image",children:(0,b.jsxs)("span",{className:g.default.navGlyph,"aria-hidden":"true",children:[(0,b.jsx)("svg",{className:`${g.default.navSvg} ${g.default.navSvgPrimary}`,viewBox:"0 0 28 28",fill:"none",children:(0,b.jsx)("path",{d:"M22 14H6M12.5 7.5L6 14L12.5 20.5",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,b.jsx)("svg",{className:`${g.default.navSvg} ${g.default.navSvgSecondary}`,viewBox:"0 0 28 28",fill:"none",children:(0,b.jsx)("path",{d:"M22 14H6M12.5 7.5L6 14L12.5 20.5",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})]})}),(0,b.jsx)("button",{ref:x,type:"button",className:`${g.default.nav} ${g.default.next}`,onClick:()=>D(1),"aria-label":"Next image",children:(0,b.jsxs)("span",{className:g.default.navGlyph,"aria-hidden":"true",children:[(0,b.jsx)("svg",{className:`${g.default.navSvg} ${g.default.navSvgPrimary}`,viewBox:"0 0 28 28",fill:"none",children:(0,b.jsx)("path",{d:"M6 14H22M15.5 7.5L22 14L15.5 20.5",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,b.jsx)("svg",{className:`${g.default.navSvg} ${g.default.navSvgSecondary}`,viewBox:"0 0 28 28",fill:"none",children:(0,b.jsx)("path",{d:"M6 14H22M15.5 7.5L22 14L15.5 20.5",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round"})})]})})]}),(0,b.jsxs)("div",{className:g.default.stage,"data-has-nav":e.items.length>1?"true":void 0,children:[(0,b.jsxs)("div",{ref:u,className:g.default.frame,"data-clean":e.cleanFrame?"true":void 0,"data-studio":e.studioStage?"true":void 0,"data-no-bar":e.hideBar?"true":void 0,style:e.frameRadius?{"--frame-radius":e.frameRadius}:void 0,children:[E&&(G?(0,b.jsx)("a",{href:F,target:H?void 0:"_blank",rel:H?void 0:"noopener noreferrer",onClick:H?a=>{a.preventDefault(),J(F)}:void 0,className:g.default.mediaLink,"aria-label":`Open ${E.alt}`,children:(0,b.jsx)("img",{src:E.src,alt:E.alt,className:g.default.media,"data-dir":o,draggable:!1})},E.src):(0,b.jsx)("img",{src:E.src,alt:E.alt,className:g.default.media,"data-dir":o},E.src)),G&&(0,b.jsx)("div",{ref:z,className:g.default.viewCursor,"data-visible":q,"aria-hidden":"true",children:(0,b.jsxs)("span",{className:g.default.viewCursorLabel,children:["VIEW",(0,b.jsxs)("svg",{width:"11",height:"11",viewBox:"0 0 11 11",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:g.default.viewCursorArrow,children:[(0,b.jsx)("line",{x1:"1",y1:"10",x2:"10",y2:"1",stroke:"#000",strokeWidth:"1.6",strokeLinecap:"round"}),(0,b.jsx)("polyline",{points:"4,1 10,1 10,7",fill:"none",stroke:"#000",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]})]})})]}),!e.hideBar&&(e.caption||e.context||e.ctaHref||!G&&F||e.items.length>1)&&(0,b.jsxs)("div",{className:g.default.bar,children:[(0,b.jsxs)("div",{className:g.default.meta,children:[e.caption&&(0,b.jsx)("p",{className:g.default.caption,children:E?.label||e.caption}),e.context&&(0,b.jsx)("p",{className:g.default.context,children:e.context}),e.ctaHref&&e.ctaLabel&&(0,b.jsxs)("button",{type:"button",className:g.default.ctaPrompt,onClick:()=>J(e.ctaHref),children:[(0,b.jsx)("span",{children:e.ctaLabel}),(0,b.jsx)("span",{"aria-hidden":"true",children:"↗"})]})]}),(0,b.jsxs)("div",{className:g.default.actions,children:[e.items.length>1&&(0,b.jsxs)("span",{className:g.default.count,children:[String(m+1).padStart(2,"0")," / ",String(e.items.length).padStart(2,"0")]}),!G&&F&&(0,b.jsx)("a",{className:g.default.link,href:F,target:"_blank",rel:"noopener noreferrer",children:"View project ↗"})]})]})]})]}),document.body)]})}var m=a.i(65798),n=a.i(48545);let o={home:"Home",about:"About",work:"Work",shorts:"Explorations",personal:"Off the Clock",explore:"Explore More",clients:"Experience",contact:"Contact"},p=[{key:"about",target:"#about"},{key:"work",target:"#work"},{key:"shorts",target:"#shorts"},{key:"personal",target:"#personal-films"},{key:"explore",target:"#explore-more"},{key:"clients",target:"#clients"}];function q(a){let b=0x811c9dc5;for(let c=0;c<a.length;c++)b^=a.charCodeAt(c),b=Math.imul(b,0x1000193);return b>>>0}function r({text:a,line:d}){let e=(0,c.useMemo)(()=>{let b=Array.from(a),c=b.map((a,b)=>b).sort((b,c)=>q(`${a}:${b}`)-q(`${a}:${c}`)),d=[];return c.forEach((a,b)=>d[a]=b),b.map((a,b)=>({c:a,i:b,rank:d[b]}))},[a]),f=[[]];return e.forEach(a=>" "===a.c?f.push([]):f[f.length-1].push(a)),(0,b.jsx)("span",{className:m.default.slotLabel,"aria-hidden":"true",children:f.map((a,c)=>(0,b.jsx)("span",{className:m.default.slotWord,children:a.map(a=>(0,b.jsx)("span",{className:m.default.slotWindow,"data-menu-character":"true","data-line":d,"data-order":a.rank,children:(0,b.jsxs)("span",{className:m.default.slotGlyph,style:{transitionDelay:`${22*a.i}ms`},children:[(0,b.jsx)("span",{children:a.c}),(0,b.jsx)("span",{children:a.c})]})},a.i))},c))})}function s({active:a}){let[g,i]=(0,c.useState)(!1),[j,k]=(0,c.useState)("home"),[l,q]=(0,c.useState)("dark"),[t,u]=(0,c.useState)(!1),[v,w]=(0,c.useState)(!1),[x,y]=(0,c.useState)(!1),z=(0,c.useRef)(null),A=(0,c.useRef)(null),B=(0,c.useRef)(null),C=(0,c.useRef)(null),D=(0,c.useRef)(!1);(0,c.useEffect)(()=>i(!0),[]),(0,c.useEffect)(()=>{let a=document.documentElement,b=new MutationObserver(()=>w("true"===a.dataset.heroScrolling));return b.observe(a,{attributes:!0,attributeFilter:["data-hero-scrolling"]}),()=>b.disconnect()},[]),(0,c.useEffect)(()=>{if(!g)return;let a=[["about","#about","top bottom"],["work","#work","top center"],["shorts","#shorts","top center"],["personal","#personal-edits","top -20%"],["explore","#explore-more","top center"],["clients","#clients","top -56%"],["contact","#contact","top 35%"]],b=[],c=window.setTimeout(()=>{a.forEach(([c,d,f],g)=>{let h=document.querySelector(d);h&&b.push(e.f.create({trigger:h,start:f,end:"bottom center",refreshPriority:-1,onEnter:()=>k(c),onEnterBack:()=>k(c),onLeaveBack:()=>k(0===g?"home":a[g-1][0])}))});let c=document.querySelector("[data-navigation-exit-marker]");c&&b.push(e.f.create({trigger:c,start:()=>`top bottom-=${Math.max(0,c.offsetHeight-24)}px`,onEnter:()=>y(!0),onLeaveBack:()=>y(!1)})),e.f.refresh()},300);return()=>{window.clearTimeout(c),b.forEach(a=>a.kill())}},[g]),(0,c.useEffect)(()=>{let a=0,b=0,c=()=>{let a=z.current;if(!a)return;let b=.5*window.innerWidth,c=Math.max(24,window.innerHeight-64),d=document.elementsFromPoint(b,c),e="dark";for(let b of d){if(a.contains(b))continue;let c=b.closest("[data-nav-tone]");if(c){e="light"===c.dataset.navTone?"light":"dark";break}}q(a=>a===e?a:e)},d=()=>{let d=performance.now();d-a>=90?(a=d,c()):b||(b=window.setTimeout(()=>{b=0,a=performance.now(),c()},95))};return c(),window.addEventListener("scroll",d,{passive:!0}),window.addEventListener("resize",d,{passive:!0}),()=>{window.clearTimeout(b),window.removeEventListener("scroll",d),window.removeEventListener("resize",d)}},[]),(0,c.useEffect)(()=>{if(!g||!A.current)return;let a=A.current,b=Array.from(a.querySelectorAll("[data-menu-character]")),c=a.querySelector("[data-menu-cta]"),d=h.f.timeline({paused:!0});return d.set(a,{autoAlpha:1},0),d.fromTo(b,{autoAlpha:0},{autoAlpha:1,duration:.46,ease:"sine.out",stagger:(a,b)=>.11*Number(b.dataset.line)+.03*Number(b.dataset.order)},.18),c&&d.fromTo(c,{autoAlpha:0,y:4},{autoAlpha:1,y:0,duration:.28,ease:"power2.out"},.21),B.current=d,()=>{d.kill()}},[g]),(0,c.useEffect)(()=>{let a=B.current;a&&(t?a.timeScale(1).play():a.timeScale(3).reverse())},[t]),(0,c.useEffect)(()=>u(!1),[j]),(0,c.useEffect)(()=>{if(!t)return;let a=a=>"Escape"===a.key&&u(!1),b=a=>{z.current&&!z.current.contains(a.target)&&u(!1)};return window.addEventListener("keydown",a),window.addEventListener("pointerdown",b),()=>{window.removeEventListener("keydown",a),window.removeEventListener("pointerdown",b)}},[t]);let E=(0,c.useCallback)(a=>{if(D.current)return;u(!1);let b=C.current,c=()=>{if("#personal-films"===a){let a=e.f.getById("personal-card");if(a)return a.end+.15*window.innerHeight}if("#work"===a){let a=e.f.getById("universe-panel");if(a)return a.end+2}let b=document.querySelector(a);if(!b)return 0;if("#about"===a)return b.getBoundingClientRect().top+window.scrollY+.02*window.innerHeight;if("#clients"===a){let a=e.f.getById("clients");if(a)return a.start+(a.end-a.start)*.08}return b.getBoundingClientRect().top+window.scrollY};if(!b||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return void(0,d.t)(c());D.current=!0;let f=Array.from(b.querySelectorAll("[data-slice]")),g=b.querySelector("[data-veil]"),i=b.querySelectorAll("[data-frost]");b.dataset.state="active",h.f.set(f,{yPercent:a=>a%2?104:-104});let j=h.f.timeline({onComplete:()=>{b.dataset.state="idle",D.current=!1}});j.to(g,{opacity:1,duration:.2},0),j.to(f,{yPercent:0,duration:.62,stagger:.052,ease:"power3.inOut"},0),j.to(i,{opacity:.62,duration:.3},.24),j.call(()=>(0,d.t)(c()),[],.82),j.to(i,{opacity:.42,duration:.2},.86),j.to(f,{yPercent:a=>a%2?-104:104,duration:.56,stagger:.048,ease:"power3.inOut"},.9),j.to(g,{opacity:0,duration:.3},1.3)},[]);if(!g)return null;let F="home"===j||"contact"===j?"dark":l;return(0,f.createPortal)((0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("nav",{ref:z,className:m.default.navigationShell,"aria-label":"Primary","data-active":a,"data-section":j,"data-menu-open":t,"data-nav-theme":F,"data-hero-scrolling":v,"data-footer-end":x,children:(0,b.jsxs)("div",{className:m.default.navigationFrame,children:[(0,b.jsx)("div",{className:m.default.menuViewport,children:(0,b.jsxs)("div",{ref:A,className:m.default.menuPanel,id:"site-menu","aria-hidden":!t,children:[(0,b.jsx)("ul",{className:m.default.menuList,children:p.map((a,c)=>(0,b.jsx)("li",{"data-current":j===a.key,children:(0,b.jsxs)("a",{href:a.target,"aria-label":o[a.key],onClick:b=>{b.preventDefault(),E(a.target)},tabIndex:t?0:-1,children:[(0,b.jsx)("span",{className:"sr-only",children:o[a.key]}),(0,b.jsx)(r,{text:o[a.key],line:c})]})},a.key))}),(0,b.jsx)("a",{className:m.default.menuCta,"data-menu-cta":"true",href:"#contact",tabIndex:t?0:-1,onClick:a=>{a.preventDefault(),E("#contact")},children:(0,b.jsx)("span",{className:m.default.ctaText,children:"Get in touch"})})]})}),(0,b.jsxs)("div",{className:m.default.navigation,children:[(0,b.jsx)("a",{className:m.default.wordmark,href:"#top","aria-label":"Arjun Aadhith — back to top",onClick:a=>{a.preventDefault(),u(!1),(0,d.t)(0,!1)},children:(0,b.jsxs)("span",{className:m.default.logoSwap,children:[(0,b.jsx)("span",{className:m.default.eyeLogo,"aria-hidden":"true",children:(0,b.jsx)("span",{style:{position:"absolute",left:0,top:"50%",width:"1.55rem",height:"1.55rem",transform:"translateY(-50%)",background:"currentColor",WebkitMask:"url(/media/about/logo.webp) center/contain no-repeat",mask:"url(/media/about/logo.webp) center/contain no-repeat"}})}),(0,b.jsxs)("span",{className:m.default.signatureLogo,"aria-hidden":"true",children:[(0,b.jsx)("span",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",fontFamily:"Unkempt, cursive",fontWeight:700,fontSize:"1.18rem",letterSpacing:"-.01em",whiteSpace:"nowrap",color:"currentColor"},children:"Arjun"}),(0,b.jsx)("span",{className:m.default.signatureTip})]})]})}),(0,b.jsx)("a",{className:m.default.currentPage,href:"#",onClick:a=>{a.preventDefault();let b=p.find(a=>a.key===j);"home"===j?(0,d.t)(0,!1):"contact"===j?E("#contact"):b&&E(b.target)},children:o[j]}),(0,b.jsxs)("button",{type:"button",className:m.default.menuButton,"aria-expanded":t,"aria-controls":"site-menu","aria-label":t?"Close menu":"Open menu",onClick:()=>u(a=>!a),children:[(0,b.jsx)("span",{}),(0,b.jsx)("span",{})]})]})]})}),(0,b.jsxs)("div",{ref:C,className:n.default.transition,"data-state":"idle","aria-hidden":"true",children:[(0,b.jsx)("span",{className:n.default.veil,"data-veil":"true"}),Array.from({length:5},(a,c)=>(0,b.jsx)("span",{className:n.default.slice,"data-direction":c%2?"up":"down",children:(0,b.jsx)("span",{className:n.default.surface,"data-slice":"true",children:(0,b.jsx)("span",{className:n.default.frost,"data-frost":"true"})})},c))]})]}),document.body)}var t=a.i(61129);function u({active:a}){return(0,b.jsx)("div",{className:t.default.atmosphere,"data-paper-atmosphere":"true","data-active":a?"true":"false","aria-hidden":"true",children:(0,b.jsx)("span",{className:t.default.noise,"aria-hidden":"true"})})}var v=a.i(28277),w=a.i(57301);let x=`precision highp float;
uniform vec2 uRes;uniform float uSpin;uniform float uInward;uniform float uNoise;
uniform float uProgress;uniform float uRupture;uniform float uPalette;uniform float uDive;uniform float uDissolve;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 pal(float t,vec3 a,vec3 b){return mix(a,b,t);}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
 float dive=smoothstep(0.,1.,uDive);
 uv*=mix(1.,.3,dive);
 float r=length(uv);float ang=atan(uv.y,uv.x);
 float inst=smoothstep(0.,1.,uRupture);
 float twist=-log2(max(r,.0005))*mix(2.35,3.85,inst)+uSpin*6.2831;
 float a2=ang+twist;
 vec2 sp=vec2(cos(a2),sin(a2))*(.6+r*1.4);
 vec2 q=vec2(fbm(sp*1.6+vec2(uNoise*.12,0.)),fbm(sp*1.6+vec2(5.2,1.3)-uInward));
 float vapor=fbm(sp*2.2+q*1.8+vec2(0.,-uInward*2.));
 float arms=.5+.5*sin(a2*2.+vapor*3.);
 float density=smoothstep(.25,.95,vapor*.9+arms*.45);
 float funnel=smoothstep(.022,.13,r);
 float edgeR=.78+uProgress*.065+(fbm(vec2(cos(ang),sin(ang))*1.6+vec2(uNoise*.18,-uNoise*.11))-.5)*.12;
 float env=1.-smoothstep(edgeR*.55,edgeR*1.25,r);
 float pt=smoothstep(0.,1.,uPalette);pt=pt*pt*pt*(pt*(pt*6.-15.)+10.);
 vec3 body=pal(pt,vec3(.045,.27,1.08),vec3(.116,.155,1.063));
 vec3 glow=pal(pt,vec3(.1,.46,1.2),vec3(.696,.152,1.178));
 vec3 col=body*density*env*funnel*(.55+.6*uProgress);
 col+=glow*pow(density*env,3.)*.55;
 float core=exp(-r*r*mix(74.,43.,uProgress));
 col+=vec3(.75,.82,1.)*core*.85*funnel;
 // sparks drifting inward (seamless 2*PI periodic angular wrap — zero left-side branch cut)
 float angWrap=mod(a2,6.2831853)/6.2831853*44.;
 vec2 g=vec2(angWrap,log2(max(r,.001))*9.+uInward*14.);
 float s=h(floor(g));float sp2=step(.985,s)*smoothstep(.5,0.,length(fract(g)-.5));
 col+=mix(glow,vec3(1.),core*4.)*sp2*env*1.4;
 if(uRupture>.7){col+=glow*smoothstep(.7,1.,uRupture)*exp(-r*r*6.)*.6;}
 col*=1.-smoothstep(.45,1.25,r)*.85;
 col=pow(max(col,0.),vec3(.9));
 float alpha=1.;
 if(uDissolve>0.){
  float th=mix(r*1.2,fbm(sp*2.+3.),.56);
  float front=uDissolve*1.34-.17;
  alpha=smoothstep(front,front+.17,th);
  col+=vec3(.6,.4,1.)*(1.-alpha)*alpha*4.;
 }
 gl_FragColor=vec4(col*alpha,alpha);
}`;class y{canvas;gl;prog;u;raf;last;phase;scale;state;onFirstFrame;painted;constructor(a){this.canvas=a,this.u={},this.raf=0,this.last=0,this.phase={spin:0,inward:0,noise:0},this.scale=1,this.state={progress:0,rupture:0,palette:0,dive:0,dissolve:0},this.painted=!1,this.resize=()=>{let a=window.innerWidth,b=window.innerHeight,c=Math.min(1,window.devicePixelRatio||1)*this.scale;this.canvas.width=Math.round(a*c),this.canvas.height=Math.round(b*c),this.gl.viewport(0,0,this.canvas.width,this.canvas.height)};let b=a.getContext("webgl",{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!b)throw Error("webgl unavailable");this.gl=b;let c=(a,c)=>{let d=b.createShader(a);if(b.shaderSource(d,c),b.compileShader(d),!b.getShaderParameter(d,b.COMPILE_STATUS))throw Error(b.getShaderInfoLog(d)||"shader");return d},d=b.createProgram();b.attachShader(d,c(b.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}")),b.attachShader(d,c(b.FRAGMENT_SHADER,x)),b.linkProgram(d),this.prog=d,b.useProgram(d);let e=b.createBuffer();b.bindBuffer(b.ARRAY_BUFFER,e),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),b.STATIC_DRAW);let f=b.getAttribLocation(d,"p");b.enableVertexAttribArray(f),b.vertexAttribPointer(f,2,b.FLOAT,!1,0,0),["uRes","uSpin","uInward","uNoise","uProgress","uRupture","uPalette","uDive","uDissolve"].forEach(a=>this.u[a]=b.getUniformLocation(d,a)),this.resize(),window.addEventListener("resize",this.resize)}resize;start(){let a=b=>{let c=this.last?Math.min(.05,(b-this.last)/1e3):.016;this.last=b;let d=this.state.rupture*this.state.rupture*(3-2*this.state.rupture);this.phase.spin+=c*(.11+.17*d),this.phase.inward+=c*(.055+.035*d),this.phase.noise+=c*(1+.55*d),this.draw(),this.raf=requestAnimationFrame(a)};this.raf=requestAnimationFrame(a)}draw(){let{gl:a,u:b,state:c}=this;a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.uniform2f(b.uRes,this.canvas.width,this.canvas.height),a.uniform1f(b.uSpin,this.phase.spin),a.uniform1f(b.uInward,this.phase.inward),a.uniform1f(b.uNoise,this.phase.noise),a.uniform1f(b.uProgress,c.progress),a.uniform1f(b.uRupture,c.rupture),a.uniform1f(b.uPalette,c.palette),a.uniform1f(b.uDive,c.dive),a.uniform1f(b.uDissolve,c.dissolve),a.drawArrays(a.TRIANGLES,0,3),this.painted||(this.painted=!0,this.onFirstFrame?.())}suspend(){cancelAnimationFrame(this.raf)}destroy(){this.suspend(),window.removeEventListener("resize",this.resize),this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}var z=a.i(35258),A=a.i(66110);let B={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var C=z;class D{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}let E=new C.Sc(-1,1,1,-1,0,1);class F extends C.ld{constructor(){super(),this.setAttribute("position",new C.ki([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new C.ki([0,2,0,0,2,0],2))}}let G=new F;class H{constructor(a){this._mesh=new C.kE(G,a)}dispose(){this._mesh.geometry.dispose()}render(a){a.render(this._mesh,E)}get material(){return this._mesh.material}set material(a){this._mesh.material=a}}class I extends D{constructor(a,b="tDiffuse"){super(),this.textureID=b,this.uniforms=null,this.material=null,a instanceof z.Zg?(this.uniforms=a.uniforms,this.material=a):a&&(this.uniforms=z.SP.clone(a.uniforms),this.material=new z.Zg({name:void 0!==a.name?a.name:"unspecified",defines:Object.assign({},a.defines),uniforms:this.uniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader})),this._fsQuad=new H(this.material)}render(a,b,c){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=c.texture),this._fsQuad.material=this.material,this.renderToScreen?a.setRenderTarget(null):(a.setRenderTarget(b),this.clear&&a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil)),this._fsQuad.render(a)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class J extends D{constructor(a,b){super(),this.scene=a,this.camera=b,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(a,b,c){let d,e,f=a.getContext(),g=a.state;g.buffers.color.setMask(!1),g.buffers.depth.setMask(!1),g.buffers.color.setLocked(!0),g.buffers.depth.setLocked(!0),this.inverse?(d=0,e=1):(d=1,e=0),g.buffers.stencil.setTest(!0),g.buffers.stencil.setOp(f.REPLACE,f.REPLACE,f.REPLACE),g.buffers.stencil.setFunc(f.ALWAYS,d,0xffffffff),g.buffers.stencil.setClear(e),g.buffers.stencil.setLocked(!0),a.setRenderTarget(c),this.clear&&a.clear(),a.render(this.scene,this.camera),a.setRenderTarget(b),this.clear&&a.clear(),a.render(this.scene,this.camera),g.buffers.color.setLocked(!1),g.buffers.depth.setLocked(!1),g.buffers.color.setMask(!0),g.buffers.depth.setMask(!0),g.buffers.stencil.setLocked(!1),g.buffers.stencil.setFunc(f.EQUAL,1,0xffffffff),g.buffers.stencil.setOp(f.KEEP,f.KEEP,f.KEEP),g.buffers.stencil.setLocked(!0)}}class K extends D{constructor(){super(),this.needsSwap=!1}render(a){a.state.buffers.stencil.setLocked(!1),a.state.buffers.stencil.setTest(!1)}}class L{constructor(a,b){if(this.renderer=a,this._pixelRatio=a.getPixelRatio(),void 0===b){let c=a.getSize(new z.wq);this._width=c.width,this._height=c.height,(b=new z.qL(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:z.HN})).texture.name="EffectComposer.rt1"}else this._width=b.width,this._height=b.height;this.renderTarget1=b,this.renderTarget2=b.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new I(B),this.copyPass.material.blending=z.A1,this.timer=new z.US}swapBuffers(){let a=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=a}addPass(a){this.passes.push(a),a.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(a,b){this.passes.splice(b,0,a),a.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(a){let b=this.passes.indexOf(a);-1!==b&&this.passes.splice(b,1)}isLastEnabledPass(a){for(let b=a+1;b<this.passes.length;b++)if(this.passes[b].enabled)return!1;return!0}render(a){this.timer.update(),void 0===a&&(a=this.timer.getDelta());let b=this.renderer.getRenderTarget(),c=!1;for(let b=0,d=this.passes.length;b<d;b++){let d=this.passes[b];if(!1!==d.enabled){if(d.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(b),d.render(this.renderer,this.writeBuffer,this.readBuffer,a,c),d.needsSwap){if(c){let b=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(b.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,a),c.setFunc(b.EQUAL,1,0xffffffff)}this.swapBuffers()}void 0!==J&&(d instanceof J?c=!0:d instanceof K&&(c=!1))}}this.renderer.setRenderTarget(b)}reset(a){if(void 0===a){let b=this.renderer.getSize(new z.wq);this._pixelRatio=this.renderer.getPixelRatio(),this._width=b.width,this._height=b.height,(a=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=a,this.renderTarget2=a.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(a,b){this._width=a,this._height=b;let c=this._width*this._pixelRatio,d=this._height*this._pixelRatio;this.renderTarget1.setSize(c,d),this.renderTarget2.setSize(c,d);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(c,d)}setPixelRatio(a){this._pixelRatio=a,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}let M={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z.Es(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class N extends D{constructor(a,b=1,c,d){super(),this.strength=b,this.radius=c,this.threshold=d,this.resolution=void 0!==a?new z.wq(a.x,a.y):new z.wq(256,256),this.clearColor=new z.Es(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let e=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);this.renderTargetBright=new z.qL(e,f,{type:z.HN,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let a=0;a<this.nMips;a++){let b=new z.qL(e,f,{type:z.HN,depthBuffer:!1});b.texture.name="UnrealBloomPass.h"+a,b.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(b);let c=new z.qL(e,f,{type:z.HN,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+a,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),e=Math.round(e/2),f=Math.round(f/2)}this.highPassUniforms=z.SP.clone(M.uniforms),this.highPassUniforms.luminosityThreshold.value=d,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new z.Zg({uniforms:this.highPassUniforms,vertexShader:M.vertexShader,fragmentShader:M.fragmentShader}),this.separableBlurMaterials=[];let g=[6,10,14,18,22];e=Math.round(this.resolution.x/2),f=Math.round(this.resolution.y/2);for(let a=0;a<this.nMips;a++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(g[a])),this.separableBlurMaterials[a].uniforms.invSize.value=new z.wq(1/e,1/f),e=Math.round(e/2),f=Math.round(f/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=b,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.uniforms.bloomFactors.value=[1,.8,.6,.4,.2],this.bloomTintColors=[new z.cE(1,1,1),new z.cE(1,1,1),new z.cE(1,1,1),new z.cE(1,1,1),new z.cE(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=z.SP.clone(B.uniforms),this.blendMaterial=new z.Zg({uniforms:this.copyUniforms,vertexShader:B.vertexShader,fragmentShader:B.fragmentShader,premultipliedAlpha:!0,blending:z.tq,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z.Es,this._oldClearAlpha=1,this._basic=new z.p$,this._fsQuad=new H(null)}dispose(){for(let a=0;a<this.renderTargetsHorizontal.length;a++)this.renderTargetsHorizontal[a].dispose();for(let a=0;a<this.renderTargetsVertical.length;a++)this.renderTargetsVertical[a].dispose();this.renderTargetBright.dispose();for(let a=0;a<this.separableBlurMaterials.length;a++)this.separableBlurMaterials[a].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(a,b){let c=Math.round(a/2),d=Math.round(b/2);this.renderTargetBright.setSize(c,d);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(c,d),this.renderTargetsVertical[a].setSize(c,d),this.separableBlurMaterials[a].uniforms.invSize.value=new z.wq(1/c,1/d),c=Math.round(c/2),d=Math.round(d/2)}render(a,b,c,d,e){a.getClearColor(this._oldClearColor),this._oldClearAlpha=a.getClearAlpha();let f=a.autoClear;a.autoClear=!1,a.setClearColor(this.clearColor,0),e&&a.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=c.texture,a.setRenderTarget(null),a.clear(),this._fsQuad.render(a)),this.highPassUniforms.tDiffuse.value=c.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,a.setRenderTarget(this.renderTargetBright),a.clear(),this._fsQuad.render(a);let g=this.renderTargetBright;for(let b=0;b<this.nMips;b++)this._fsQuad.material=this.separableBlurMaterials[b],this.separableBlurMaterials[b].uniforms.colorTexture.value=g.texture,this.separableBlurMaterials[b].uniforms.direction.value=N.BlurDirectionX,a.setRenderTarget(this.renderTargetsHorizontal[b]),a.clear(),this._fsQuad.render(a),this.separableBlurMaterials[b].uniforms.colorTexture.value=this.renderTargetsHorizontal[b].texture,this.separableBlurMaterials[b].uniforms.direction.value=N.BlurDirectionY,a.setRenderTarget(this.renderTargetsVertical[b]),a.clear(),this._fsQuad.render(a),g=this.renderTargetsVertical[b];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,a.setRenderTarget(this.renderTargetsHorizontal[0]),a.clear(),this._fsQuad.render(a),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,e&&a.state.buffers.stencil.setTest(!0),this.renderToScreen?a.setRenderTarget(null):a.setRenderTarget(c),this._fsQuad.render(a),a.setClearColor(this._oldClearColor,this._oldClearAlpha),a.autoClear=f}_getSeparableBlurMaterial(a){let b=[],c=a/3;for(let d=0;d<a;d++)b.push(.39894*Math.exp(-.5*d*d/(c*c))/c);let d=[],e=[];for(let c=1;c<a;c+=2){let f=b[c],g=c+1<a?b[c+1]:0,h=f+g;d.push((c*f+(c+1)*g)/h),e.push(h)}return new z.Zg({defines:{KERNEL_PAIRS:d.length},uniforms:{colorTexture:{value:null},invSize:{value:new z.wq(.5,.5)},direction:{value:new z.wq(.5,.5)},centerWeight:{value:b[0]},gaussianOffsets:{value:d},gaussianWeights:{value:e}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(a){return new z.Zg({defines:{NUM_MIPS:a},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}function O(a){let b=a>>>0;return()=>(b=1664525*b+0x3c6ef35f>>>0)/0x100000000}function P(a=1024,b=!1){let c=document.createElement("canvas");c.width=a,c.height=a;let d=c.getContext("2d"),e=O(b?918273:482719);d.fillStyle="rgb(148, 232, 185)",d.fillRect(0,0,a,a);for(let b=0;b<650;b++){let b=e()*a,c=e()*a,f=(.015+.085*e())*a,g=Math.round(105+90*e()),h=Math.round(140+95*e()),i=d.createRadialGradient(b,c,0,b,c,f);i.addColorStop(0,`rgba(${g}, 235, ${h}, ${.08+.14*e()})`),i.addColorStop(1,"rgba(140, 235, 180, 0)"),d.fillStyle=i,d.beginPath(),d.arc(b,c,f,0,2*Math.PI),d.fill()}let f=b?8:10,g=a/f;d.lineCap="round";for(let c=0;c<f;c++){let f=c*g,h=b?4+c%2:5,i=a/h,j=c%2*(.48*i);for(let a=-1;a<=h;a++){let c=a*i+j,h=Math.round(126+48*e()),k=Math.round(155+75*e());d.fillStyle=`rgba(${h}, 240, ${k}, 0.24)`,d.fillRect(c+3,f+3,i-6,g-6),d.strokeStyle="rgba(215, 250, 150, 0.22)",d.lineWidth=2,d.beginPath(),d.moveTo(c+3,f+4),d.lineTo(c+i-4,f+4),d.stroke(),d.strokeStyle="rgba(28, 34, 240, 0.78)",d.lineWidth=b?4.5:3.2,d.beginPath(),d.moveTo(c,f),d.lineTo(c+(e()-.5)*4,f+g),d.stroke()}d.strokeStyle="rgba(24, 30, 245, 0.84)",d.lineWidth=b?5:3.6,d.beginPath(),d.moveTo(0,f);for(let b=0;b<=a;b+=32)d.lineTo(b,f+(e()-.5)*2.4);d.stroke()}for(let b=0;b<160;b++){let b=e()*a,c=e()*a,f=4+Math.floor(7*e()),g=e()*Math.PI*2;d.strokeStyle=`rgba(32, 55, 230, ${.24+.42*e()})`,d.lineWidth=.8+1.6*e(),d.beginPath(),d.moveTo(b,c);for(let a=0;a<f;a++)g+=(e()-.5)*1.1,b+=Math.cos(g)*(6+16*e()),c+=Math.sin(g)*(6+16*e()),d.lineTo(b,c);d.stroke()}if(!b)for(let b=0;b<240;b++){let b=e()*a,c=e()*a,f=35+140*e();d.strokeStyle=`rgba(62, 165, 220, ${.06+.1*e()})`,d.lineWidth=1.2+2.8*e(),d.beginPath(),d.moveTo(b,c),d.lineTo(b+(e()-.5)*3,c+f),d.stroke()}for(let b=0;b<3200;b++){let b=e()*a,c=e()*a,f=.6+2.2*e();d.fillStyle=e()>.38?"rgba(38, 90, 230, 0.28)":"rgba(220, 245, 140, 0.16)",d.fillRect(b,c,f,f)}let h=new z.Nk(c);return h.wrapS=z.FP,h.wrapT=z.FP,h.anisotropy=8,h.needsUpdate=!0,h}N.BlurDirectionX=new z.wq(1,0),N.BlurDirectionY=new z.wq(0,1);let Q=`
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
}
float fbm2(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.04 + vec2(17.1, 31.7);
    a *= 0.5;
  }
  return s;
}
float fbm3(vec3 p) {
  float s = 0.0;
  float a = 0.52;
  for (int i = 0; i < 3; i++) {
    s += a * vnoise3(p);
    p = p * 2.06 + vec3(13.7, 29.1, 7.3);
    a *= 0.48;
  }
  return s;
}
float stairHeightGLSL(float z) {
  float h = 0.0;
  h += 3.4 * clamp((8.0 - z) / 20.0, 0.0, 1.0);
  h += 3.4 * clamp((-16.0 - z) / 18.0, 0.0, 1.0);
  h += 3.4 * clamp((-38.0 - z) / 16.0, 0.0, 1.0);
  return h;
}
`,R=`
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vInstVar;
void main() {
  #ifdef USE_INSTANCING
    vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
    mat3 nm = mat3(modelMatrix) * mat3(instanceMatrix);
    vInstVar = fract(sin(dot(instanceMatrix[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    vec4 wp = modelMatrix * vec4(position, 1.0);
    mat3 nm = mat3(modelMatrix);
    vInstVar = 0.5;
  #endif
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(nm * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,S=`
precision highp float;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vInstVar;

uniform sampler2D uStoneTex;
uniform float uTime;
uniform float uBass;
uniform float uMid;
uniform float uHigh;
uniform float uAmp;
uniform float uDoorOpen;
uniform float uFissures;
uniform float uMetallic;
uniform float uTexScale;
uniform vec3 uBaseTint;
uniform vec3 uCameraPos;

${Q}

vec4 sampleTriplanar(vec3 P, vec3 w, float scale) {
  vec4 tx = texture2D(uStoneTex, P.zy * scale);
  vec4 ty = texture2D(uStoneTex, P.xz * scale);
  vec4 tz = texture2D(uStoneTex, P.xy * scale);
  return tx * w.x + ty * w.y + tz * w.z;
}

void main() {
  vec3 P = vWorldPos;
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCameraPos - P);

  vec3 an = abs(N);
  vec3 w = pow(an, vec3(4.0));
  w /= max(0.0001, w.x + w.y + w.z);

  // Sample 1024x1024 procedural PBR chiseled stone texture + finite-difference bump relief!
  float sc = uTexScale;
  vec4 s0 = sampleTriplanar(P, w, sc);
  float eps = 0.085;
  float hx = sampleTriplanar(P + vec3(eps, 0.0, 0.0), w, sc).r;
  float hy = sampleTriplanar(P + vec3(0.0, eps, 0.0), w, sc).r;
  float hz = sampleTriplanar(P + vec3(0.0, 0.0, eps), w, sc).r;
  vec3 grad = vec3(hx - s0.r, hy - s0.r, hz - s0.r) / eps;
  // Project gradient onto tangent plane for crisp physical stone relief
  vec3 surfGrad = grad - N * dot(grad, N);
  float bumpStrength = mix(0.68, 0.28, uMetallic);
  vec3 Np = normalize(N - surfGrad * bumpStrength);

  float height = s0.r;
  float mortar = s0.g;
  float rough = mix(0.54, 0.94, s0.b);
  if (uMetallic > 0.5) rough = mix(0.32, 0.68, s0.b);

  // Architectural contact AO near floor / stair crevices / upper vault
  float floorY = stairHeightGLSL(P.z);
  float groundAo = mix(0.52, 1.0, smoothstep(0.0, 2.2, abs(P.y - floorY)));
  float blockTone = 0.82 + 0.34 * vInstVar;
  vec3 albedo = uBaseTint * (0.48 + 0.62 * height) * mix(0.46, 1.0, mortar) * blockTone * groundAo;

  // Dielectric F0 = 0.042 (matching suho.studio), metallic chains F0 = 0.62
  vec3 F0 = mix(vec3(0.042), vec3(0.55, 0.56, 0.62), uMetallic);
  float ndv = max(0.02, dot(Np, V));
  vec3 fresnel = F0 + (1.0 - F0) * pow(1.0 - ndv, 5.0);

  // Deep weathered Gothic cathedral hemisphere ambient
  vec3 ambient = albedo * mix(vec3(0.055, 0.052, 0.072), vec3(0.155, 0.165, 0.215), 0.5 + 0.5 * Np.y);

  // 1. Cold Overhead Cathedral Skylight Shaft (from (-13, 73, -36), grazing stairs, balustrades & fluted pillars!)
  vec3 skyOrigin = vec3(-13.0, 73.0, -36.0);
  vec3 Lsky = normalize(skyOrigin - P);
  float ndlSky = max(0.0, dot(Np, Lsky));
  vec3 Hsky = normalize(Lsky + V);
  float specSky = pow(max(0.0, dot(Np, Hsky)), mix(18.0, 56.0, 1.0 - rough)) * (1.1 - rough);
  vec3 coolBlue = vec3(0.40, 0.52, 0.76);
  vec3 skyLit = (albedo * ndlSky * 1.28 + fresnel * specSky * 0.52) * coolBlue * 0.78;

  // 2. Blazing Crimson Portal Slit Area Light (deep saturated blood-red grazing inner fluted columns & treads)
  float slitY = clamp(P.y + 5.0, 12.0, 72.0);
  vec3 portalPos = vec3(0.0, slitY, -87.5);
  vec3 LportVec = portalPos - P;
  float dPort = length(LportVec);
  vec3 Lp = LportVec / max(0.001, dPort);
  float gatePulse = 1.0 + 0.10 * sin(uTime * 1.15) + 0.04 * sin(uTime * 2.9) + uBass * 0.32 + uAmp * 0.14;
  float openBoost = 0.75 + 0.42 * uDoorOpen;
  float attP = gatePulse * openBoost * 24.0 / (34.0 + dPort * dPort * 0.042);
  float naveBeam = mix(0.18, 1.0, exp(-P.x * P.x * 0.0048));
  float ndlP = max(0.0, dot(Np, Lp));
  vec3 Hp = normalize(Lp + V);
  float specP = pow(max(0.0, dot(Np, Hp)), mix(18.0, 68.0, 1.0 - rough));
  vec3 crimsonDiffuse = vec3(0.95, 0.022, 0.026);
  vec3 crimsonSpec = vec3(3.2, 0.055, 0.022);
  vec3 portalLit = (albedo * ndlP * crimsonDiffuse + fresnel * specP * crimsonSpec * (1.05 - rough) * 0.34) * attP * naveBeam;

  // 3. Intimate Blue Votive Candle Clusters along foreground & landings
  float flick = 1.0 + 0.15 * sin(uTime * 7.8) + 0.08 * sin(uTime * 14.3) + uHigh * 0.35;
  vec3 candleBlue = vec3(0.11, 0.42, 1.05);
  vec3 candleLit = vec3(0.0);
  vec3 cPos[3];
  cPos[0] = vec3(7.4, 2.5, 21.8);
  cPos[1] = vec3(8.5, 5.2, -13.5);
  cPos[2] = vec3(-8.5, 5.2, -13.5);
  for (int i = 0; i < 3; i++) {
    vec3 dv = cPos[i] - P;
    float d = length(dv);
    float att = flick * 5.2 / (1.8 + d * d * 0.42);
    candleLit += albedo * max(0.0, dot(Np, dv / max(0.001, d))) * candleBlue * att;
  }

  vec3 col = ambient + skyLit + portalLit + candleLit;

  // 4. 7 Crisp Longitudinal Glowing Sapphire-Blue Mineral Fissures snaking continuously up treads AND risers!
  if (uFissures > 0.5 && (N.y > 0.18 || N.z > 0.45)) {
    float corridorMask = smoothstep(-84.0, -56.0, P.z) * smoothstep(32.0, 20.0, P.z);
    float minDist = 99.0;
    float fSeed = 0.0;
    const float LANE_X[7] = float[7](-6.2, -4.1, -2.0, 0.15, 2.25, 4.35, 6.35);
    for (int i = 0; i < 7; i++) {
      float fi = float(i);
      float meander = sin(P.z * (0.095 + fi * 0.011) + fi * 2.17) * 0.72
                    + cos(P.z * (0.23 - fi * 0.014) + fi * 4.3) * 0.32
                    + (fbm2(vec2(P.z * 0.16, fi * 3.7)) - 0.5) * 0.62;
      float dLane = abs(P.x - (LANE_X[i] + meander));
      if (dLane < minDist) {
        minDist = dLane;
        fSeed = fi;
      }
    }

    float riserFactor = N.y > 0.28 ? 1.0 : 0.78;
    float chasm = 1.0 - smoothstep(0.055, 0.22, minDist);
    float glowEdge = 1.0 - smoothstep(0.010, 0.064, minDist);
    float brightCore = 1.0 - smoothstep(0.003, 0.022, minDist);
    float mineralPulse = 0.56 + 0.44 * sin(P.z * 0.34 + uTime * 1.02 + fSeed * 1.9 + uMid * 2.4);
    float segmentMask = smoothstep(0.26, 0.68, fbm2(vec2(P.z * 0.16 + fSeed * 4.1, P.x * 0.24)));

    col *= (1.0 - 0.88 * chasm * corridorMask * riserFactor);
    vec3 fissCol = mix(vec3(0.04, 0.30, 0.96), vec3(0.28, 0.68, 1.18), brightCore);
    col += fissCol * (glowEdge * 0.48 + brightCore * 1.05) * mineralPulse * (0.34 + 0.66 * segmentMask) * corridorMask * riserFactor;
  }

  // Distance fog fade into cathedral abyss (depth volumetric pass adds the real 3D god-rays & swirling smoke!)
  float distCam = length(P - uCameraPos);
  float farFade = 1.0 - exp(-distCam * distCam * 0.000085);
  col = mix(col, vec3(0.014, 0.012, 0.024), clamp(farFade, 0.0, 0.78));

  gl_FragColor = vec4(col, 1.0);
}
`,T=`
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,U=`
precision highp float;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

uniform sampler2D uGateTex;
uniform float uTime;
uniform float uBass;
uniform float uAmp;
uniform float uDoorOpen;
uniform float uIsTrim;
uniform vec3 uCameraPos;

void main() {
  vec3 P = vWorldPos;
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCameraPos - P);

  vec4 g = texture2D(uGateTex, vUv);
  float cutDepth = g.r;
  float bareMetal = max(g.g, uIsTrim * 0.55);
  float rustCrust = g.b;

  // Finite-difference micro-normal from sword cuts & hammered iron dimples
  vec2 texel = vec2(1.0 / 512.0, 1.0 / 1024.0);
  float dx = texture2D(uGateTex, vUv + vec2(texel.x * 2.0, 0.0)).r - cutDepth;
  float dy = texture2D(uGateTex, vUv + vec2(0.0, texel.y * 2.0)).r - cutDepth;
  vec3 Np = normalize(N + vec3(dx * 2.4, dy * 2.4, 0.0));

  // Blackened iron dielectric coating over gleaming exposed metallic F0 on sword scars & strap bracing
  vec3 baseIron = mix(vec3(0.047, 0.050, 0.065), vec3(0.115, 0.120, 0.140), bareMetal);
  baseIron = mix(baseIron, vec3(0.082, 0.046, 0.042), rustCrust * 0.35);
  baseIron *= (1.0 - cutDepth * 0.55);

  float roughness = mix(0.90, 0.34, bareMetal);
  vec3 F0 = mix(vec3(0.048), vec3(0.72, 0.74, 0.80), bareMetal);
  float ndv = max(0.02, dot(Np, V));
  vec3 fresnel = F0 + (1.0 - F0) * pow(1.0 - ndv, 5.0);

  // Intense crimson grazing specular from the blazing portal slit right between the doors!
  float slitY = clamp(P.y, 12.0, 82.0);
  vec3 Lport = normalize(vec3(0.0, slitY, -89.5) - P);
  float distSlit = abs(P.x);
  float slitAtt = (0.78 + 0.65 * uDoorOpen) * (1.0 + 0.12 * sin(uTime * 1.15) + uBass * 0.45) / (0.65 + distSlit * 0.24);
  float ndlP = max(0.0, dot(Np, Lport));
  vec3 Hp = normalize(Lport + V);
  float specP = pow(max(0.0, dot(Np, Hp)), mix(14.0, 72.0, 1.0 - roughness));

  // Exact suho.studio crimson specular vec3(7.4, 0.105, 0.025) glinting off sword cuts & rivets!
  vec3 crimsonSpec = vec3(7.4, 0.105, 0.025);
  vec3 col = baseIron * vec3(0.05, 0.055, 0.085);
  col += baseIron * ndlP * vec3(0.85, 0.03, 0.035) * slitAtt * 0.72;
  col += fresnel * specP * crimsonSpec * slitAtt * (0.14 + bareMetal * 0.62);

  // Cold skylight grazing the upper iron bracing
  vec3 Lsky = normalize(vec3(-13.0, 73.0, -36.0) - P);
  vec3 Hsky = normalize(Lsky + V);
  float specSky = pow(max(0.0, dot(Np, Hsky)), 28.0);
  col += (baseIron * max(0.0, dot(Np, Lsky)) * 0.35 + fresnel * specSky * 0.35) * vec3(0.28, 0.40, 0.64);

  gl_FragColor = vec4(col, 1.0);
}
`,V=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,W=`
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uBass;
uniform float uMid;
uniform float uAmp;
${Q}
void main() {
  vec2 uv = vUv;
  float cx = abs(uv.x - 0.5) * 2.0;
  float n1 = fbm2(vec2(uv.x * 3.4, uv.y * 4.8 - uTime * 0.38));
  float n2 = fbm2(vec2(uv.x * 6.2 + n1 * 1.15, uv.y * 8.4 - uTime * 0.68 + uMid * 0.9));
  float heat = clamp(pow(exp(-cx * cx * 1.45), 1.35) * (0.58 + 0.52 * n2), 0.0, 1.0);
  float vertical = smoothstep(0.0, 0.05, uv.y) * smoothstep(1.0, 0.88, uv.y);
  float pulse = 1.0 + 0.14 * sin(uTime * 1.18) + 0.06 * sin(uTime * 2.75) + uBass * 0.5 + uAmp * 0.22;
  // Exact suho.studio advected wine/ember curtain gradient (deep pure crimson core, never blown-out white)
  vec3 col = mix(vec3(0.18, 0.004, 0.012), vec3(1.18, 0.032, 0.018), heat) * pulse * vertical;
  gl_FragColor = vec4(col, 1.0);
}
`,X=`
attribute vec3 aOffset;
attribute float aScale;
attribute float aPhase;
attribute float aZPos;
varying vec2 vUv;
varying float vPhase;
varying float vIgnite;
uniform float uTime;
uniform float uHigh;
uniform float uEyeZ;
void main() {
  vUv = uv;
  vPhase = aPhase;
  // Sequential ignition as camera approaches (eye.z <= candle.z + 30)
  vIgnite = smoothstep(34.0, 22.0, uEyeZ - aZPos);
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(0.0, 1.0, 0.0);
  float sway = sin(uTime * 6.8 + aPhase) * 0.14 + sin(uTime * 13.1 + aPhase * 2.1) * 0.06;
  float stretch = (1.0 + 0.12 * sin(uTime * 8.9 + aPhase * 1.3) + uHigh * 0.34) * (0.15 + 0.85 * vIgnite);
  vec2 local = position.xy * aScale;
  local.x += sway * uv.y * uv.y * aScale;
  local.y *= stretch;
  vec3 worldPos = aOffset + camRight * local.x + camUp * local.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
}
`,Y=`
precision highp float;
varying vec2 vUv;
varying float vPhase;
varying float vIgnite;
uniform float uTime;
uniform float uHigh;
void main() {
  if (vIgnite < 0.01) discard;
  vec2 p = vUv * 2.0 - 1.0;
  p.y -= 0.08;
  float taper = mix(1.0, 3.2, smoothstep(-0.4, 0.95, p.y));
  float d = length(vec2(p.x * taper, p.y * 0.95));
  float flame = smoothstep(0.86, 0.10, d);
  float core = smoothstep(0.42, 0.0, length(vec2(p.x * 1.9, (p.y + 0.26) * 1.2)));
  float flicker = 0.85 + 0.15 * sin(uTime * 11.4 + vPhase) + uHigh * 0.42;

  vec3 outer = vec3(0.04, 0.22, 0.98);
  vec3 mid = vec3(0.16, 0.62, 1.25);
  vec3 hot = vec3(0.68, 0.92, 1.35);
  vec3 col = mix(outer, mid, flame) + hot * core * 0.65;
  float halo = exp(-dot(p, p) * 3.2) * 0.22;
  gl_FragColor = vec4((col * flame + outer * halo) * flicker * vIgnite * 0.96, 1.0);
}
`,Z=`
attribute float aSize;
attribute float aSeed;
varying float vHeat;
varying float vAlpha;
uniform float uTime;
uniform float uHigh;
uniform float uAmp;
uniform float uDpr;
void main() {
  vec3 p = position;
  float t = uTime * (0.24 + 0.22 * fract(aSeed * 7.3));
  p.y = mod(p.y + t * 1.05, 52.0) + 0.8;
  p.x += sin(t * 0.85 + aSeed * 19.0) * 1.45;
  p.z += cos(t * 0.68 + aSeed * 13.0) * 1.35;

  vHeat = exp(-p.x * p.x * 0.018) * smoothstep(10.0, -78.0, p.z);
  float twinkle = 0.42 + 0.58 * sin(uTime * (1.7 + fract(aSeed * 11.0) * 2.5) + aSeed * 31.0);
  vAlpha = twinkle * (0.34 + 0.42 * uHigh + 0.24 * uAmp);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp((aSize * (1.0 + uHigh * 0.35) * uDpr * 150.0) / max(1.0, -mv.z), 1.0, 8.5);
  gl_Position = projectionMatrix * mv;
}
`,$=`
precision highp float;
varying float vHeat;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.04, d);
  // suho.studio violet-blue dust motes (#614096 / #4d78a6) warmed by crimson shaft
  vec3 cool = vec3(0.38, 0.47, 0.68);
  vec3 warm = vec3(1.25, 0.22, 0.18);
  vec3 col = mix(cool, warm, vHeat);
  gl_FragColor = vec4(col * soft * vAlpha, 1.0);
}
`,_={uniforms:{tScene:{value:null},tDepth:{value:null},tBlueNoise:{value:null},uInvProj:{value:new z.nd},uCamMatrixWorld:{value:new z.nd},uCameraPos:{value:new z.cE},uResolution:{value:new z.wq(1440,900)},uTime:{value:0},uDoorOpen:{value:0},uBass:{value:0},uMid:{value:0},uAmp:{value:0},uSteps:{value:20}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tScene;
    uniform sampler2D tDepth;
    uniform sampler2D tBlueNoise;
    uniform mat4 uInvProj;
    uniform mat4 uCamMatrixWorld;
    uniform vec3 uCameraPos;
    uniform vec2 uResolution;
    uniform float uTime;
    uniform float uDoorOpen;
    uniform float uBass;
    uniform float uMid;
    uniform float uAmp;
    uniform float uSteps;
    varying vec2 vUv;

    ${Q}

    // Henyey-Greenstein phase function (suho.studio g = 0.28)
    float hgPhase(float cosTheta, float g) {
      float g2 = g * g;
      return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.001, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
    }

    vec3 reconstructWorldPos(vec2 uv, float depth) {
      vec4 clip = vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
      vec4 view = uInvProj * clip;
      view /= max(0.00001, view.w);
      return (uCamMatrixWorld * view).xyz;
    }

    void main() {
      vec3 baseCol = texture2D(tScene, vUv).rgb;
      float depth = texture2D(tDepth, vUv).r;
      vec3 worldPos = reconstructWorldPos(vUv, depth);

      vec3 rayVec = worldPos - uCameraPos;
      float rayLen = length(rayVec);
      vec3 rayDir = rayVec / max(0.0001, rayLen);
      float marchDist = min(rayLen, 145.0);

      // Blue-noise jitter eliminates raymarching banding completely
      float jitter = texture2D(tBlueNoise, (gl_FragCoord.xy / 64.0) + fract(uTime * 0.618)).r;

      int steps = int(uSteps);
      float stepLen = marchDist / uSteps;

      float pulse = 1.0 + 0.10 * sin(uTime * 1.15) + 0.04 * sin(uTime * 2.6) + uBass * 0.28 + uAmp * 0.12;
      // Narrow razor-sharp crimson slit light (matching suho.studio final_step_506.png)
      float slitHalfW = mix(0.65, 1.45, uDoorOpen);
      vec3 skyBeamAxis = normalize(vec3(0.24, -1.0, -0.22));
      vec3 skyOrigin = vec3(-13.0, 73.0, -36.0);

      vec3 accumLight = vec3(0.0);
      float transmittance = 1.0;

      for (int i = 0; i < 20; i++) {
        if (i >= steps) break;
        float t = (float(i) + jitter) * stepLen;
        if (t > marchDist) break;
        vec3 p = uCameraPos + rayDir * t;

        // Keep immediate foreground floor sharp & clear (suho.studio smoothstep(2., 25., travel))
        float nearClear = smoothstep(5.0, 26.0, t);

        // 1. Fast domain-warped 3D swirling smoke (1 vnoise3 warp + 1 fbm3 -> ~4x faster GPU framerate!)
        float gust = sin(p.z * 0.045 - uTime * 0.24) * 1.9 + cos(uTime * 0.16 + p.x * 0.055) * 1.1;
        vec3 flowP = vec3(p.x * 0.068 - uTime * 0.14 + gust * 0.09, p.y * 0.052 - uTime * 0.11, p.z * 0.048 + uTime * 0.05);
        float warpN = vnoise3(flowP * 0.9 + vec3(3.1, -uTime * 0.06, 7.4));
        float smokeNoise = fbm3(flowP + vec3(warpN * 0.85, warpN * 0.45, -warpN * 0.65));
        float billows = smoothstep(0.24, 0.80, smokeNoise);

        // 2. Billowing Ruby-Crimson Portal Smoke Plume spilling out over the top stairs (visible right at scroll=0!)
        float distFromDoorZ = max(0.0, p.z - (-89.0));
        float plumeConeW = slitHalfW + 4.8 + distFromDoorZ * 0.28;
        float plumeX = exp(-(p.x * p.x) / max(2.2, plumeConeW * plumeConeW));
        float plumeY = smoothstep(5.0, 15.0, p.y) * smoothstep(76.0, 24.0, p.y);
        float plumeZ = exp(-distFromDoorZ * 0.022);
        float plumeDensity = plumeX * plumeY * plumeZ * (0.48 + 1.35 * billows) * 0.052;

        // 3. Subtle Low-Lying Slate-Blue Stair & Pillar-Base Mist (restrained, dark-moody — zero white haze)
        float floorH = stairHeightGLSL(p.z);
        float mistHeight = p.y - floorH - 1.25;
        float stairMistBand = exp(-max(0.0, mistHeight) * 0.28) * smoothstep(-2.4, 0.4, mistHeight);
        float stairMistZ = smoothstep(-86.0, -54.0, p.z) * smoothstep(22.0, 2.0, p.z);
        float stairMistMask = stairMistBand * stairMistZ * exp(-p.x * p.x * 0.0026) * nearClear;
        float stairMist = stairMistMask * (0.38 + 1.10 * billows) * 0.022;

        // 4. Whisper-Subtle Dark Violet-Indigo Nave Air around the fluted pillars
        float naveVeil = smoothstep(64.0, 6.0, p.y) * smoothstep(22.0, -10.0, p.z) * nearClear * (0.0016 + 0.0036 * billows);

        float density = plumeDensity + stairMist + naveVeil;

        // 5. Pure Blood-Crimson Portal God-Ray Shaft + Billowing Red Smoke Parcels (zero pink/white blowout!)
        vec3 toSlit = normalize(vec3(0.0, clamp(p.y + 2.0, 14.0, 74.0), -90.5) - p);
        float phaseRed = hgPhase(dot(rayDir, toSlit), 0.28) * 2.9;
        float shaftSpread = slitHalfW * 1.12 + distFromDoorZ * (0.058 + 0.034 * uDoorOpen);
        float shaftCore = exp(-(p.x * p.x) / max(0.65, shaftSpread * shaftSpread));
        float shaftWide = exp(-(p.x * p.x) / max(16.0, (shaftSpread * 5.0) * (shaftSpread * 5.0)));
        float shaftAtt = exp(-distFromDoorZ * 0.021) * smoothstep(5.0, 14.0, p.y) * smoothstep(82.0, 34.0, p.y);

        vec3 redScatter = (vec3(1.10, 0.010, 0.013) * shaftCore * 0.74 + vec3(0.50, 0.007, 0.014) * shaftWide * 0.58)
                        * shaftAtt * phaseRed * pulse * (0.76 + 0.36 * uDoorOpen);

        // 6. Restrained Cool Slate-Blue Stair Mist + Deep Obsidian-Violet Smoke (no washed-out white mist!)
        vec3 relSky = p - skyOrigin;
        float alongSky = max(0.0, dot(relSky, skyBeamAxis));
        float perpSky = length(relSky - skyBeamAxis * alongSky);
        float skyCone = exp(-(perpSky * perpSky) / (82.0 + alongSky * 4.8)) * smoothstep(0.0, 14.0, alongSky);

        vec3 lowMistCol = vec3(0.036, 0.056, 0.094) * stairMistMask * (0.48 + 1.05 * billows);
        vec3 naveSmokeCol = mix(vec3(0.009, 0.008, 0.020), vec3(0.030, 0.012, 0.050), billows) * nearClear * 0.26;
        vec3 skyMistCol = vec3(0.048, 0.078, 0.145) * skyCone * (0.28 + 0.65 * billows);

        vec3 stepLight = (
          redScatter * (0.32 + plumeDensity * 21.0 + stairMist * 16.0 + billows * 0.50)
          + (lowMistCol * 0.72 + skyMistCol * 0.42 + naveSmokeCol) * (0.42 + billows * 0.80)
        ) * stepLen * 0.038;

        accumLight += transmittance * stepLight;
        transmittance *= exp(-density * stepLen * 0.26);
        if (transmittance < 0.14) break;
      }

      // Preserve velvety blood-crimson saturation & rich dark obsidian cathedral contrast
      accumLight = accumLight / (vec3(1.0) + accumLight * 0.96);
      vec3 outCol = baseCol * mix(0.80, 1.0, transmittance) + accumLight;
      gl_FragColor = vec4(outCol, 1.0);
    }
  `},aa={uniforms:{tDiffuse:{value:null},uTime:{value:0},uDarkness:{value:0},uEnclosure:{value:0},uAmp:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uDarkness;
    uniform float uEnclosure;
    uniform float uAmp;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    // Exponential highlight shoulder above 0.72 preserving pure saturated crimson without orange washout
    vec3 highlightShoulder(vec3 x) {
      vec3 knee = vec3(0.72);
      vec3 over = max(x - knee, vec3(0.0));
      vec3 compressed = knee + (vec3(1.0) - knee) * (vec3(1.0) - exp(-over / (vec3(1.0) - knee)));
      return mix(x, compressed, step(knee, x));
    }

    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      col *= (1.0 + uAmp * 0.07);
      col = highlightShoulder(col * 1.04);

      // Exact suho.studio filmic gamma grade pow(colour, vec3(0.86, 0.88, 0.87))
      col = pow(max(col, vec3(0.0)), vec3(0.86, 0.88, 0.87));

      // Radial vignette (0.57..1.0) + scroll-arrival radial enclosure closing from screen edges
      vec2 v = (vUv - 0.5) * vec2(1.18, 1.0);
      float r = length(v);
      float vig = smoothstep(0.95, 0.24, r);
      col *= mix(0.57, 1.0, vig);

      float encl = smoothstep(0.13, 0.72, r) * uEnclosure;
      col *= (1.0 - encl);

      // Subtle paper/fibre grain (+-0.0045)
      float g = (hash(vUv * 880.0 + fract(uTime * 0.7)) - 0.5) * 0.009;
      col = max(vec3(0.0), col + g);

      // Arrival blackout to #000 at walk = 1.0
      col *= (1.0 - smoothstep(0.0, 1.0, uDarkness));
      gl_FragColor = vec4(col, 1.0);
    }
  `};function ab(a,b,c,d){let e=new z.Ow,f=.5*a,g=f+c;e.moveTo(-g,0);for(let a=0;a<=22;a++){let d=a/22,f=-g+g*d,h=Math.pow(Math.sin(d*Math.PI*.5),.78)*(b+.88*c);e.lineTo(f,h)}for(let a=1;a<=22;a++){let d=a/22,f=g*d,h=Math.pow(Math.cos(d*Math.PI*.5),.78)*(b+.88*c);e.lineTo(f,h)}e.lineTo(g,0),e.lineTo(f,0);for(let a=22;a>=0;a--){let c=a/22,d=f*c,g=Math.pow(Math.cos(c*Math.PI*.5),.78)*b;e.lineTo(d,g)}for(let a=21;a>=0;a--){let c=a/22,d=-f+f*c,g=Math.pow(Math.sin(c*Math.PI*.5),.78)*b;e.lineTo(d,g)}e.closePath();let h=new z.Jy(e,{depth:d,bevelEnabled:!0,bevelThickness:.22,bevelSize:.16,bevelSegments:2});return h.translate(0,0,-(.5*d)),h}function ac(a){return 0+3.4*Math.min(1,Math.max(0,(8-a)/20))+3.4*Math.min(1,Math.max(0,(-16-a)/18))+3.4*Math.min(1,Math.max(0,(-38-a)/16))}class ad{canvas;renderer;scene;camera;sceneTarget;composer;fogPass;bloomPass;gradePass;stoneShaftTex;stoneFloorTex;gateTex;blueNoiseTex;leftDoorPivot;rightDoorPivot;shaderUniforms;raf;t0;last;visible;destroyed;reducedMotion;mouseTarget;mouseSmooth;prevWalk;footfall;walk;focus;ready;onReady;audioSampler;constructor(a,b){this.canvas=a,this.raf=0,this.t0=performance.now(),this.last=performance.now(),this.visible=!0,this.destroyed=!1,this.reducedMotion=!1,this.mouseTarget=new z.wq(0,0),this.mouseSmooth=new z.wq(0,0),this.prevWalk=0,this.footfall=0,this.walk=0,this.focus=[.5,.55],this.ready=!1,this.onPointerMove=a=>{let b=a.clientX/Math.max(1,window.innerWidth)*2-1,c=-(a.clientY/Math.max(1,window.innerHeight)*2-1);this.mouseTarget.set(b,c)},this.resize=()=>{if(this.destroyed)return;let a=this.canvas.getBoundingClientRect(),b=Math.max(1,Math.round(a.width||window.innerWidth)),c=Math.max(1,Math.round(a.height||window.innerHeight)),d=b<768,e=Math.min(d?1.15:1.25,window.devicePixelRatio||1);this.renderer.setPixelRatio(e),this.renderer.setSize(b,c,!1);let f=Math.max(1,Math.round(b*e)),g=Math.max(1,Math.round(c*e));this.sceneTarget.setSize(f,g),this.composer.setSize(b,c),this.bloomPass.setSize(b,c),this.fogPass.uniforms.uResolution.value.set(f,g),this.fogPass.uniforms.uSteps.value=d?14:20,this.camera.fov=b<c?62:52,this.camera.aspect=b/c,this.camera.updateProjectionMatrix()};let c=window.innerWidth<768;this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.renderer=new A.f({canvas:a,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setClearColor(394507,1);let d=Math.min(c?1.15:1.25,window.devicePixelRatio||1);this.renderer.setPixelRatio(d),this.scene=new z.P6,this.scene.background=new z.Es(394507);let e=Math.max(1,a.clientWidth||window.innerWidth),f=Math.max(1,a.clientHeight||window.innerHeight);this.camera=new z.zm(e<f?62:52,e/f,.2,240),this.stoneShaftTex=P(c?512:1024,!1),this.stoneFloorTex=P(c?512:1024,!0),this.gateTex=function(){let a=document.createElement("canvas");a.width=512,a.height=1024;let b=a.getContext("2d"),c=O(774123);b.fillStyle="rgb(12, 18, 78)",b.fillRect(0,0,512,1024);for(let a=0;a<1400;a++){let a=512*c(),d=1024*c(),e=4+18*c(),f=4+22*c(),g=b.createRadialGradient(a,d,0,a,d,Math.max(e,f)),h=Math.round(50+145*c()),i=Math.round(14+48*c());g.addColorStop(0,`rgba(18, ${i}, ${h}, ${.09+.12*c()})`),g.addColorStop(1,"rgba(12, 18, 78, 0)"),b.fillStyle=g,b.beginPath(),b.ellipse(a,d,e,f,c()*Math.PI,0,2*Math.PI),b.fill()}for(let a of[168.96,337.92])b.strokeStyle="rgba(210, 85, 160, 0.55)",b.lineWidth=4,b.beginPath(),b.moveTo(a,0),b.lineTo(a,1024),b.stroke();for(let[a,c,d,e]of(b.lineCap="round",[[.08,.16,.72,.29],[.24,.24,.94,.39],[.12,.37,.82,.48],[.05,.46,.64,.59],[.32,.53,.95,.64],[.18,.63,.88,.71],[.09,.74,.76,.83],[.26,.12,.66,.19],[.44,.41,.92,.52],[.14,.84,.62,.92]]))b.strokeStyle="rgba(95, 245, 25, 0.88)",b.lineWidth=7.5,b.beginPath(),b.moveTo(512*a,1024*c-1.5),b.lineTo(512*d,1024*e-1.5),b.stroke(),b.strokeStyle="rgba(252, 165, 12, 0.95)",b.lineWidth=2.6,b.beginPath(),b.moveTo(512*a,1024*c),b.lineTo(512*d,1024*e),b.stroke();for(let a=0;a<34;a++){let a=512*c(),d=1024*c(),e=35+140*c(),f=(c()-.5)*1.15;b.strokeStyle=`rgba(195, ${Math.round(160+90*c())}, 24, ${.42+.45*c()})`,b.lineWidth=1+2.2*c(),b.beginPath(),b.moveTo(a,d),b.lineTo(a+Math.cos(f)*e,d+Math.sin(f)*e),b.stroke()}let d=new z.Nk(a);return d.wrapS=z.Jr,d.wrapT=z.Jr,d.anisotropy=8,d.needsUpdate=!0,d}(),this.blueNoiseTex=function(a=64){let b=new Uint8Array(a*a*4);for(let c=0;c<a;c++)for(let d=0;d<a;d++){let e=Math.floor((.06711056*d+.00583715*c)%1*52.9829189%1*255),f=(c*a+d)*4;b[f]=e,b[f+1]=e,b[f+2]=e,b[f+3]=255}let c=new z.U7(b,a,a,z.W1);return c.wrapS=z.FP,c.wrapT=z.FP,c.minFilter=z.r8,c.magFilter=z.r8,c.needsUpdate=!0,c}(64),this.shaderUniforms={uTime:{value:0},uBass:{value:.16},uMid:{value:.14},uHigh:{value:.12},uAmp:{value:.14},uDoorOpen:{value:0},uCameraPos:{value:new z.cE(4.2,3.8,35)},uEyeZ:{value:35}},this.buildCathedral(c);let g=!!(this.renderer.extensions.get("EXT_color_buffer_half_float")||this.renderer.extensions.get("EXT_color_buffer_float")),h=Math.max(1,Math.round(e*d)),i=Math.max(1,Math.round(f*d));this.sceneTarget=new z.qL(h,i,{type:g?z.HN:z.Zi,minFilter:z.VV,magFilter:z.VV,depthBuffer:!0,stencilBuffer:!1,depthTexture:new z.ei(h,i,z.MC)}),this.composer=new L(this.renderer),this.fogPass=new I(_,""),this.fogPass.uniforms.tBlueNoise.value=this.blueNoiseTex,this.fogPass.uniforms.uSteps.value=c?14:20,this.composer.addPass(this.fogPass),this.bloomPass=new N(new z.wq(e,f),.28,.65,.82),this.composer.addPass(this.bloomPass),this.gradePass=new I(aa),this.composer.addPass(this.gradePass),this.resize(),window.addEventListener("resize",this.resize),window.addEventListener("pointermove",this.onPointerMove,{passive:!0}),this.renderFrame(.016),this.ready=!0}makeStoneMat(a={}){return new z.Zg({vertexShader:R,fragmentShader:S,uniforms:{uStoneTex:{value:a.floor?this.stoneFloorTex:this.stoneShaftTex},uTime:this.shaderUniforms.uTime,uBass:this.shaderUniforms.uBass,uMid:this.shaderUniforms.uMid,uHigh:this.shaderUniforms.uHigh,uAmp:this.shaderUniforms.uAmp,uDoorOpen:this.shaderUniforms.uDoorOpen,uCameraPos:this.shaderUniforms.uCameraPos,uFissures:{value:+!!a.fissures},uMetallic:{value:a.metallic??0},uTexScale:{value:a.texScale??.068},uBaseTint:{value:new z.cE(...a.tint??[.28,.26,.27])}}})}makeGateMat(a=!1){return new z.Zg({vertexShader:T,fragmentShader:U,uniforms:{uGateTex:{value:this.gateTex},uTime:this.shaderUniforms.uTime,uBass:this.shaderUniforms.uBass,uAmp:this.shaderUniforms.uAmp,uDoorOpen:this.shaderUniforms.uDoorOpen,uIsTrim:{value:+!!a},uCameraPos:this.shaderUniforms.uCameraPos}})}buildCathedral(a){let b=this.makeStoneMat({floor:!0,fissures:!0,texScale:.062,tint:[.32,.29,.31]}),c=this.makeStoneMat({floor:!1,fissures:!1,texScale:.072,tint:[.35,.32,.335]}),d=this.makeStoneMat({floor:!1,fissures:!1,texScale:.055,tint:[.29,.27,.29]}),e=this.makeStoneMat({floor:!1,metallic:.85,texScale:.14,tint:[.075,.078,.092]}),f=this.makeStoneMat({floor:!1,texScale:.045,tint:[.11,.105,.13]}),g=this.makeGateMat(!1),h=this.makeGateMat(!0),i=O(13379),j=new z.t,k=new z.CQ(66,56,1,1);k.rotateX(-Math.PI/2);let l=new z.kE(k,b);l.position.set(0,0,26),this.scene.add(l);let m=new z.kE(new z.kG(44,10.2,42),b);m.position.set(0,5.1,-75),this.scene.add(m);let n=[{zStart:8,zEnd:-12,yStart:0,yEnd:3.4,steps:13,width:17.6},{zStart:-16,zEnd:-34,yStart:3.4,yEnd:6.8,steps:13,width:16.8},{zStart:-38,zEnd:-54,yStart:6.8,yEnd:10.2,steps:13,width:16}],o=n.reduce((a,b)=>a+9*b.steps,0)+18,p=new z.kG(1,1,1),q=new z.YJ(p,b,o),r=0;for(let a of n){let b=(a.zStart-a.zEnd)/a.steps,c=(a.yEnd-a.yStart)/a.steps,d=a.width/9;for(let e=0;e<a.steps;e++){let f=a.zStart-(e+.5)*b,g=a.yStart+(e+1)*c;for(let c=0;c<9;c++){let e=-(.5*a.width)+(c+.5)*d,h=g+(i()-.5)*.065;j.position.set(e+(i()-.5)*.05,.5*h,f+(i()-.5)*.05),j.rotation.set((i()-.5)*.032,(i()-.5)*.03,(i()-.5)*.028),j.scale.set(.96*d,Math.max(.24,h),1.07*b),j.updateMatrix(),q.setMatrixAt(r++,j.matrix)}}}for(let a of[{x:0,y:1.7,z:-14,sx:17.6,sy:3.4,sz:4.4},{x:0,y:3.4,z:-36,sx:16.8,sy:6.8,sz:4.4},{x:-9.4,y:.45,z:23.5,sx:2.1,sy:.9,sz:1.5},{x:-11.5,y:.32,z:17.8,sx:1.5,sy:.65,sz:1.3},{x:10.6,y:.34,z:19.2,sx:1.7,sy:.68,sz:1.2}]){if(r>=o)break;j.position.set(a.x,a.y,a.z),j.rotation.set(0,(i()-.5)*.2,0),j.scale.set(a.sx,a.sy,a.sz),j.updateMatrix(),q.setMatrixAt(r++,j.matrix)}q.count=r,q.instanceMatrix.needsUpdate=!0,this.scene.add(q);let s=new z.kG(1,1,1),t=[];for(let a of[-1,1])for(let b of n){let c=a*(.5*b.width+.68),d=b.zStart-b.zEnd,e=Math.atan2(b.yEnd-b.yStart,d),f=Math.hypot(d,b.yEnd-b.yStart);j.position.set(c,(b.yStart+b.yEnd)*.5+.35,(b.zStart+b.zEnd)*.5),j.rotation.set(e,0,0),j.scale.set(1.05,.78,f+.5),j.updateMatrix(),t.push(j.matrix.clone()),j.position.set(c,(b.yStart+b.yEnd)*.5+2.22,(b.zStart+b.zEnd)*.5),j.rotation.set(e,0,0),j.scale.set(1.18,.42,f+.75),j.updateMatrix(),t.push(j.matrix.clone());for(let a=0;a<9;a++){let e=(a+.5)/9,f=b.zStart-e*d,g=b.yStart+e*(b.yEnd-b.yStart),h=.24>i(),k=h?.55+.5*i():1.65;j.position.set(c,g+.42+.5*k,f),j.rotation.set(0,(i()-.5)*.1,h?(i()-.5)*.16:0),j.scale.set(.36,k,.36),j.updateMatrix(),t.push(j.matrix.clone())}for(let a of[b.zStart,b.zEnd]){let d=a===b.zStart?b.yStart:b.yEnd;j.position.set(c,d+1.45,a),j.rotation.set(0,0,0),j.scale.set(1.55,3,1.55),j.updateMatrix(),t.push(j.matrix.clone()),j.position.set(c,d+3.08,a),j.scale.set(1.85,.34,1.85),j.updateMatrix(),t.push(j.matrix.clone())}}let u=new z.YJ(s,c,t.length);t.forEach((a,b)=>u.setMatrixAt(b,a)),u.instanceMatrix.needsUpdate=!0,this.scene.add(u);let v=function(a=10){let b=new z.o1(2.352,2.45,66.5,6*a,32,!1),c=b.attributes.position;for(let b=0;b<c.count;b++){let d=c.getX(b),e=c.getY(b),f=c.getZ(b),g=Math.hypot(d,f);if(g>.1){let h=Math.atan2(f,d),i=e+33.25,j=a=>.22*Math.exp(-Math.pow((i-a)*1.15,2))*2.45+.11*Math.exp(-Math.pow((i-a-1.1)*2.1,2))*2.45+.11*Math.exp(-Math.pow((i-a+1.1)*2.1,2))*2.45,k=g+-(.115*Math.pow(Math.max(0,Math.cos(h*a)),1.45)*2.45)+j(13)+j(34)+j(57);c.setX(b,Math.cos(h)*k),c.setZ(b,Math.sin(h)*k)}}return b.computeVertexNormals(),b}(10),w=new z.fa(2.75,.52,10,24);w.rotateX(.5*Math.PI);let x=new z.kG(6.6,.85,6.6),y=new z.kG(5.9,.72,5.9),A=new z.o1(3.45,2.35,2.8,12),B=ab(31,19.5,2.6,2.8),C=ab(17.5,24,2.2,2.4),D=[14,-8,-30,-52,-74,-96];for(let a=0;a<D.length;a++){let b=D[a];for(let a of[-1,1]){let d=16.4*a,e=b<8?Math.max(0,ac(b)-.5):0,f=new z.kE(v,c);f.position.set(d,e+34.5,b),this.scene.add(f);let g=new z.kE(x,c);g.position.set(d,e+.42,b),this.scene.add(g);let h=new z.kE(y,c);h.position.set(d,e+1.2,b),this.scene.add(h);let i=new z.kE(w,c);i.position.set(d,e+1.85,b),this.scene.add(i);let j=new z.kE(A,c);j.position.set(d,66.5,b),this.scene.add(j)}if(a<4){let a=new z.kE(B,c);a.position.set(0,56,b),this.scene.add(a)}}for(let a=0;a<D.length-1;a++){let b=(D[a]+D[a+1])*.5;for(let a of[-1,1]){let c=new z.kE(C,f);c.rotation.y=.5*Math.PI,c.position.set(22*a,12,b),this.scene.add(c)}}let E=new z.kE(new z.kG(2.5,94,165),f);E.position.set(-28,44,-30),this.scene.add(E);let F=new z.kE(new z.kG(2.5,94,165),f);F.position.set(28,44,-30),this.scene.add(F);let G=new z.kE(new z.kG(58,3,165),f);G.position.set(0,88,-30),this.scene.add(G);let H=new z.kE(new z.kG(58,92,3),f);for(let a of(H.position.set(0,46,-94.4),this.scene.add(H),[-1,1])){let b=new z.kE(new z.kG(4.6,76,4.8),d);b.position.set(19.8*a,46,-85.4),this.scene.add(b);let c=new z.kE(new z.kG(5.6,80,5.2),d);c.position.set(22.8*a,48,-88.8),this.scene.add(c)}let I=new z.kG(2.6,3.8,5.2),J=[];for(let a of[-1,1])for(let b=0;b<19;b++){let c=b/18,d=22*(1-c)*a,e=62+26.5*Math.pow(Math.sin(c*Math.PI*.5),.78),f=a*(.15+1.12*c);j.position.set(d,e,-86.2),j.rotation.set(0,0,f),j.scale.set(1+b%2*.14,1,1),j.updateMatrix(),J.push(j.matrix.clone())}let K=new z.YJ(I,d,J.length);J.forEach((a,b)=>K.setMatrixAt(b,a)),K.instanceMatrix.needsUpdate=!0,this.scene.add(K);let L=new z.o1(.24,.28,.55,8);L.rotateX(.5*Math.PI);let M=a=>{let b=new z.C9;b.position.set(18*a,0,-87.6);let c=-(8.825*a),d=new z.kE(new z.kG(17.65,74,2),g);for(let a of(d.position.set(c,47.2,0),b.add(d),[20,38.5,60.8])){let d=new z.kE(new z.kG(.98*17.65,1.65,2.65),h);d.position.set(c,a,.18),b.add(d);for(let d=0;d<9;d++){let e=c-.44*17.65+d/8*17.65*.88,f=new z.kE(L,h);f.position.set(e,a,1.52),b.add(f)}}for(let a of[-.36,0,.36]){let d=new z.kE(new z.kG(.85,74,2.55),h);d.position.set(c+17.65*a,47.2,.14),b.add(d)}let e=new z.kE(new z.kG(1.15,74,2.8),h);return e.position.set(-(17.07*a),47.2,.22),b.add(e),this.scene.add(b),b};this.leftDoorPivot=M(-1),this.rightDoorPivot=M(1);let N=new z.Zg({vertexShader:V,fragmentShader:W,uniforms:{uTime:this.shaderUniforms.uTime,uBass:this.shaderUniforms.uBass,uMid:this.shaderUniforms.uMid,uAmp:this.shaderUniforms.uAmp},depthWrite:!1}),P=new z.kE(new z.CQ(14,76),N);P.position.set(0,48.2,-91.8),this.scene.add(P);let Q=new z.fa(.56,.16,8,16),R=[],S=a=>{for(let b=0;b<a.length-1;b++){let c=a[b],d=a[b+1],e=c.clone().add(d).multiplyScalar(.5),f=d.clone().sub(c).normalize(),g=new z.as().setFromUnitVectors(new z.cE(1,0,0),f);b%2==1&&g.multiply(new z.as().setFromAxisAngle(new z.cE(1,0,0),.5*Math.PI)),j.position.copy(e),j.quaternion.copy(g),j.scale.set(1.28,.9,.9),j.updateMatrix(),R.push(j.matrix.clone())}},T=[];for(let a=0;a<=32;a++){let b=a/32,c=12-34*b,d=-6.8+1.65*Math.sin(b*Math.PI*2.4)+1.4*b;T.push(new z.cE(d,ac(c)+.36,c))}S(T);let U=[];for(let a=0;a<=22;a++){let b=a/22;U.push(new z.cE(-9.8+6.4*b,.28,22.8+1.8*Math.sin(4.4*b)))}S(U);let _=[];for(let a=0;a<=22;a++){let b=a/22;_.push(new z.cE(6.2+5.8*b,.28,22.6+1.5*Math.cos(3.9*b)))}S(_);let aa=new z.YJ(Q,e,R.length);R.forEach((a,b)=>aa.setMatrixAt(b,a)),aa.instanceMatrix.needsUpdate=!0,this.scene.add(aa);let ad=this.makeStoneMat({floor:!1,texScale:.22,tint:[.2,.22,.29]}),ae=[{x:7.35,y:.72,z:21.8,h:1.65,r:.14},{x:7.72,y:.72,z:21.62,h:1.28,r:.13},{x:7.05,y:.72,z:21.58,h:.92,r:.12}],af=new z.kE(new z.kG(1.9,.72,1.65),c);for(let a of(af.position.set(7.4,.36,21.7),af.rotation.y=-.18,this.scene.add(af),[{cx:8.6,cy:3.7,cz:-13.5,n:3},{cx:-8.6,cy:3.7,cz:-13.5,n:3},{cx:8.1,cy:7.1,cz:-35.5,n:3},{cx:-8.1,cy:7.1,cz:-35.5,n:3},{cx:7.5,cy:10.5,cz:-55.5,n:3},{cx:-7.5,cy:10.5,cz:-55.5,n:3}])){let b=new z.kE(new z.kG(1.8,.6,1.6),c);b.position.set(a.cx,a.cy-.3,a.cz),this.scene.add(b);for(let b=0;b<a.n;b++){let c=b/a.n*Math.PI*2+i(),d=.22+.35*i();ae.push({x:a.cx+Math.cos(c)*d,y:a.cy,z:a.cz+Math.sin(c)*d,h:.72+.95*i(),r:.11+.05*i()})}}let ag=new z.o1(1,1.08,1,10),ah=new z.YJ(ag,ad,ae.length),ai=new Float32Array(3*ae.length),aj=new Float32Array(ae.length),ak=new Float32Array(ae.length),al=new Float32Array(ae.length);ae.forEach((a,b)=>{j.position.set(a.x,a.y+.5*a.h,a.z),j.rotation.set(0,0,0),j.scale.set(a.r,a.h,a.r),j.updateMatrix(),ah.setMatrixAt(b,j.matrix),ai[3*b]=a.x,ai[3*b+1]=a.y+a.h+.24,ai[3*b+2]=a.z,aj[b]=b<3?.48:.42,ak[b]=i()*Math.PI*2,al[b]=a.z}),ah.instanceMatrix.needsUpdate=!0,this.scene.add(ah);let am=new z.CQ(.68,1.28),an=new z.Kx;an.index=am.index,an.attributes.position=am.attributes.position,an.attributes.uv=am.attributes.uv,an.setAttribute("aOffset",new z.VZ(ai,3)),an.setAttribute("aScale",new z.VZ(aj,1)),an.setAttribute("aPhase",new z.VZ(ak,1)),an.setAttribute("aZPos",new z.VZ(al,1)),an.instanceCount=ae.length;let ao=new z.Zg({vertexShader:X,fragmentShader:Y,transparent:!0,depthWrite:!1,blending:z.tq,uniforms:{uTime:this.shaderUniforms.uTime,uHigh:this.shaderUniforms.uHigh,uEyeZ:this.shaderUniforms.uEyeZ}}),ap=new z.kE(an,ao);ap.frustumCulled=!1,this.scene.add(ap);let aq=a?950:1900,ar=new Float32Array(3*aq),as=new Float32Array(aq),at=new Float32Array(aq);for(let a=0;a<aq;a++)ar[3*a]=(i()-.5)*42,ar[3*a+1]=52*i(),ar[3*a+2]=36-124*i(),as[a]=.35+1.1*i(),at[a]=i();let au=new z.ld;au.setAttribute("position",new z.f5(ar,3)),au.setAttribute("aSize",new z.f5(as,1)),au.setAttribute("aSeed",new z.f5(at,1));let av=new z.Zg({vertexShader:Z,fragmentShader:$,transparent:!0,depthWrite:!1,blending:z.tq,uniforms:{uTime:this.shaderUniforms.uTime,uHigh:this.shaderUniforms.uHigh,uAmp:this.shaderUniforms.uAmp,uDpr:{value:this.renderer.getPixelRatio()}}}),aw=new z.sy(au,av);aw.frustumCulled=!1,this.scene.add(aw)}onPointerMove;resize;setVisible(a){this.visible=a}start(){if(this.resize(),this.renderFrame(.016),this.onReady?.(),this.reducedMotion)return;let a=b=>{if(this.destroyed)return;let c=Math.min(.05,Math.max(.001,(b-this.last)/1e3));this.last=b,this.visible&&this.walk<.998&&this.renderFrame(c),this.raf=requestAnimationFrame(a)};this.raf=requestAnimationFrame(a)}renderFrame(a){let b=this.reducedMotion?7.8:(performance.now()-this.t0)/1e3,c=this.audioSampler?this.audioSampler(b,a):{bass:.16,mid:.14,high:.12,amplitude:.14,active:!1},d=1-Math.exp(-(3.6*a));this.mouseSmooth.lerp(this.mouseTarget,d);let e=Math.min(1,Math.max(0,(b-.8)/6.8)),f=e*e*e*(10-15*e+6*e*e);this.leftDoorPivot.rotation.y=.055+.12*f,this.rightDoorPivot.rotation.y=-(.085+.225*f);let g=Math.min(1,Math.max(0,this.walk)),h=Math.min(1,Math.abs(g-this.prevWalk)/Math.max(1e-5,a)*22);this.prevWalk=g,this.footfall+=(h-this.footfall)*(1-Math.exp(-a/.16));let i=35-115*g,j=(35-i)/1.65*Math.PI,k=.055*Math.sin(j)*this.footfall,l=.075*Math.sin(2*j)*this.footfall,m=z.rA.smoothstep(g,0,.65),n=(1-Math.exp(-.38*b))*(1-z.rA.smoothstep(g,.05,.8)),o=.33*Math.sin(.09*b)*n,p=1-z.rA.smoothstep(g,.68,.95),q=ac(i)+1.8*z.rA.smoothstep(-i,65,76),r=4.2*(1-m)+o+.9*this.mouseSmooth.x*p+k,s=3.8+q+.38*this.mouseSmooth.y*p+l;this.camera.position.set(r,s,i);let t=-1.2*(1-g)+1.15*this.mouseSmooth.x*p+k,u=28+-(g*g*(3-2*g)*6)+.65*this.mouseSmooth.y*p+.45*l;this.camera.lookAt(t,u,-84),this.camera.rotateZ(.0038*Math.sin(j)*this.footfall),this.camera.updateMatrixWorld(!0),this.shaderUniforms.uTime.value=b,this.shaderUniforms.uBass.value=c.bass,this.shaderUniforms.uMid.value=c.mid,this.shaderUniforms.uHigh.value=c.high,this.shaderUniforms.uAmp.value=c.amplitude,this.shaderUniforms.uDoorOpen.value=f,this.shaderUniforms.uCameraPos.value.copy(this.camera.position),this.shaderUniforms.uEyeZ.value=i,this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera),this.renderer.setRenderTarget(null),this.fogPass.uniforms.tScene.value=this.sceneTarget.texture,this.fogPass.uniforms.tDepth.value=this.sceneTarget.depthTexture,this.fogPass.uniforms.uInvProj.value.copy(this.camera.projectionMatrixInverse),this.fogPass.uniforms.uCamMatrixWorld.value.copy(this.camera.matrixWorld),this.fogPass.uniforms.uCameraPos.value.copy(this.camera.position),this.fogPass.uniforms.uTime.value=b,this.fogPass.uniforms.uDoorOpen.value=f,this.fogPass.uniforms.uBass.value=c.bass,this.fogPass.uniforms.uMid.value=c.mid,this.fogPass.uniforms.uAmp.value=c.amplitude,this.bloomPass.strength=.26+.12*c.bass+.06*c.amplitude+.05*f,this.gradePass.uniforms.uTime.value=b,this.gradePass.uniforms.uAmp.value=c.amplitude,this.gradePass.uniforms.uDarkness.value=z.rA.smoothstep(g,.8,1),this.gradePass.uniforms.uEnclosure.value=.72*z.rA.smoothstep(g,.56,.96),this.composer.render()}destroy(){this.destroyed=!0,cancelAnimationFrame(this.raf),window.removeEventListener("resize",this.resize),window.removeEventListener("pointermove",this.onPointerMove),this.stoneShaftTex.dispose(),this.stoneFloorTex.dispose(),this.gateTex.dispose(),this.blueNoiseTex.dispose(),this.sceneTarget.depthTexture?.dispose(),this.sceneTarget.dispose(),this.scene.traverse(a=>{a.geometry&&a.geometry.dispose();let b=a.material;Array.isArray(b)?b.forEach(a=>a.dispose()):b&&b.dispose()}),this.composer.dispose(),this.renderer.dispose()}}let ae=[{root:36.71,pad:[146.83,174.61,220,329.63],motif:[440,523.25,587.33,659.25,698.46,880],bowed:[329.63,440,587.33]},{root:29.14,pad:[116.54,174.61,220,329.63],motif:[349.23,440,587.33,659.25,783.99,880],bowed:[293.66,329.63,440]},{root:49,pad:[146.83,196,233.08,349.23],motif:[392,440,466.16,587.33,698.46,783.99],bowed:[293.66,392,466.16]},{root:55,pad:[110,164.81,220,293.66],motif:[329.63,440,523.25,587.33,659.25,880],bowed:[329.63,440,659.25]}];class af{ctx=null;analyser=null;masterGain=null;proximityGain=null;padFilter=null;subFilter=null;reverbInput=null;delayInput=null;subOscMain=null;subOscOct=null;padVoices=[];freqData=null;timeData=null;chordTimer=null;motifTimer=null;pulseTimer=null;swellTimer=null;chordIndex=0;playing=!1;proximity=0;inHero=!0;smoothed={bass:0,mid:0,high:0,amplitude:0};get isPlaying(){return this.playing}buildGraph(){if(this.ctx)return;let a=window.AudioContext||window.webkitAudioContext;if(!a)throw Error("Web Audio API unavailable");let b=new a,c=b.currentTime,d=b.createAnalyser();d.fftSize=512,d.smoothingTimeConstant=.85;let e=b.createDynamicsCompressor();e.threshold.setValueAtTime(-14,c),e.knee.setValueAtTime(18,c),e.ratio.setValueAtTime(3,c);let f=b.createGain();f.gain.setValueAtTime(1e-4,c);let g=b.createGain();g.gain.setValueAtTime(1,c),f.connect(g),g.connect(e),e.connect(d),d.connect(b.destination);let h=b.createConvolver();h.buffer=function(a,b=6.4,c=2.45){let d=a.sampleRate,e=Math.floor(d*b),f=a.createBuffer(2,e,d);for(let a=0;a<2;a++){let b=f.getChannelData(a),g=0,h=0;for(let a=0;a<e;a++){let f=a/e,i=Math.min(1,a/(.035*d))*Math.pow(1-f,c),j=2*Math.random()-1,k=.14+.48*Math.pow(1-f,1.3);g+=(j-g)*k,h+=.85*k*(g-h),b[a]=h*i*.72}[.031,.067,.119,.193,.289].forEach((c,f)=>{let g=Math.floor(c*d)+29*a;g<e&&(b[g]+=.22/(f+1)*(f%2==0?1:-1))})}return f}(b,6.4,2.45);let i=b.createGain();i.gain.setValueAtTime(.92,c);let j=b.createGain();j.gain.setValueAtTime(.78,c),i.connect(h),h.connect(j),j.connect(f);let k=b.createGain();k.gain.setValueAtTime(.65,c);let l=b.createDelay(1.2);l.delayTime.setValueAtTime(.38,c);let m=b.createDelay(1.2);m.delayTime.setValueAtTime(.57,c);let n=b.createBiquadFilter();n.type="lowpass",n.frequency.setValueAtTime(1850,c);let o=b.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1450,c);let p=b.createGain();p.gain.setValueAtTime(.42,c);let q=b.createGain();q.gain.setValueAtTime(.38,c);let r=b.createStereoPanner();r.pan.setValueAtTime(-.68,c);let s=b.createStereoPanner();s.pan.setValueAtTime(.68,c),k.connect(l),l.connect(n),n.connect(r),r.connect(f),r.connect(i),n.connect(p),p.connect(m),m.connect(o),o.connect(s),s.connect(f),s.connect(i),o.connect(q),q.connect(l);let t=b.createBiquadFilter();t.type="lowpass",t.frequency.setValueAtTime(125,c),t.Q.setValueAtTime(1.6,c);let u=b.createGain();u.gain.setValueAtTime(.36,c),t.connect(u),u.connect(f),u.connect(i);let v=ae[0],w=b.createOscillator(),x=b.createGain();w.type="sine",w.frequency.setValueAtTime(v.root,c),x.gain.setValueAtTime(.75,c),w.connect(x),x.connect(t),w.start();let y=b.createOscillator(),z=b.createGain();y.type="triangle",y.frequency.setValueAtTime(2*v.root,c),z.gain.setValueAtTime(.28,c),y.connect(z),z.connect(t),y.start();let A=b.createBiquadFilter();A.type="lowpass",A.frequency.setValueAtTime(480,c),A.Q.setValueAtTime(1.4,c);let B=b.createOscillator(),C=b.createGain();B.type="sine",B.frequency.setValueAtTime(.075,c),C.gain.setValueAtTime(195,c),B.connect(C),C.connect(A.frequency),B.start();let D=b.createGain();D.gain.setValueAtTime(.22,c),A.connect(D),D.connect(i),D.connect(f);let E=[],F=[-.55,.55,-.32,.32];v.pad.forEach((a,d)=>{let e=b.createStereoPanner();e.pan.setValueAtTime(F[d%F.length],c),e.connect(A);let f=b.createOscillator(),g=b.createOscillator(),h=b.createGain(),i=b.createGain();f.type=0===d?"sawtooth":"triangle",g.type="sine",f.frequency.setValueAtTime(a,c),g.frequency.setValueAtTime(a,c),f.detune.setValueAtTime(-8+1.5*d,c),g.detune.setValueAtTime(8-1.5*d,c),h.gain.setValueAtTime(0===d?.18:.24,c),i.gain.setValueAtTime(.26,c),f.connect(h),g.connect(i),h.connect(e),i.connect(e),f.start(),g.start(),E.push({oscA:f,oscB:g})});let G=5*b.sampleRate,H=b.createBuffer(2,G,b.sampleRate);for(let a=0;a<2;a++){let b=H.getChannelData(a),c=0,d=0,e=0;for(let a=0;a<G;a++){let f=2*Math.random()-1;c=.996*c+.025*f,d=.982*d+.032*f,e=.935*e+.044*f,b[a]=(c+d+e)*.34}}let I=b.createBufferSource();I.buffer=H,I.loop=!0;let J=b.createBiquadFilter();J.type="bandpass",J.frequency.setValueAtTime(280,c),J.Q.setValueAtTime(1.8,c);let K=b.createOscillator(),L=b.createGain();K.frequency.setValueAtTime(.09,c),L.gain.setValueAtTime(110,c),K.connect(L),L.connect(J.frequency),K.start();let M=b.createStereoPanner(),N=b.createOscillator(),O=b.createGain();N.frequency.setValueAtTime(.048,c),O.gain.setValueAtTime(.55,c),N.connect(O),O.connect(M.pan),N.start();let P=b.createGain();P.gain.setValueAtTime(.065,c),I.connect(J),J.connect(M),M.connect(P),P.connect(i),I.start(),this.ctx=b,this.analyser=d,this.masterGain=f,this.proximityGain=g,this.padFilter=A,this.subFilter=t,this.reverbInput=i,this.delayInput=k,this.subOscMain=w,this.subOscOct=y,this.padVoices=E,this.freqData=new Uint8Array(new ArrayBuffer(d.frequencyBinCount)),this.timeData=new Uint8Array(new ArrayBuffer(d.frequencyBinCount))}triggerAwakeningSting(){if(!this.ctx||!this.reverbInput||!this.delayInput||!this.masterGain)return;let a=this.ctx,b=a.currentTime,c=a.createOscillator(),d=a.createGain();c.type="sine",c.frequency.setValueAtTime(62,b),c.frequency.exponentialRampToValueAtTime(36.71,b+.9),d.gain.setValueAtTime(1e-4,b),d.gain.linearRampToValueAtTime(.32,b+.08),d.gain.exponentialRampToValueAtTime(1e-4,b+2.8),c.connect(d),d.connect(this.masterGain),d.connect(this.reverbInput),c.start(b),c.stop(b+2.9);let e=[293.66,440,659.25,698.46],f=[-.45,.35,-.25,.5];e.forEach((a,c)=>{let d=b+.14+.26*c;this.playCrystalNote(a,d,f[c],c===e.length-1?.11:.085,3.6)})}playCrystalNote(a,b,c,d=.08,e=3.2){if(!this.ctx||!this.reverbInput||!this.delayInput)return;let f=this.ctx,g=f.createStereoPanner();g.pan.setValueAtTime(c,b),g.connect(this.delayInput),g.connect(this.reverbInput);let h=f.createOscillator(),i=f.createOscillator(),j=f.createGain(),k=f.createGain();h.type="sine",h.frequency.setValueAtTime(a,b),i.type="sine",i.frequency.setValueAtTime(2*a,b),j.gain.setValueAtTime(.42*a,b),j.gain.exponentialRampToValueAtTime(.01,b+.55),k.gain.setValueAtTime(1e-4,b),k.gain.linearRampToValueAtTime(d,b+.025),k.gain.exponentialRampToValueAtTime(.32*d,b+.65),k.gain.exponentialRampToValueAtTime(1e-4,b+e),i.connect(j),j.connect(h.frequency),h.connect(k),k.connect(g),h.start(b),i.start(b),h.stop(b+e+.08),i.stop(b+e+.08);let l=f.createOscillator(),m=f.createGain();l.type="triangle",l.frequency.setValueAtTime(2.998*a,b),m.gain.setValueAtTime(1e-4,b),m.gain.linearRampToValueAtTime(.16*d,b+.018),m.gain.exponentialRampToValueAtTime(1e-4,b+1.25),l.connect(m),m.connect(g),l.start(b),l.stop(b+1.35)}triggerMysteriousMotif(){if(!this.playing||!this.ctx)return;let a=ae[this.chordIndex],b=this.ctx.currentTime,c=Math.random()>.45?3:2,d=Math.floor(Math.random()*a.motif.length);for(let e=0;e<c;e++){d=(d+(Math.random()>.5?1:-1)+a.motif.length)%a.motif.length;let c=a.motif[d],f=(2*Math.random()-1)*.68,g=.34+.24*Math.random();this.playCrystalNote(c,b+e*g,f,.068+.025*Math.random(),3.4)}}triggerSubPulse(){if(!this.playing||!this.ctx||!this.subFilter||!this.reverbInput)return;let a=this.ctx,b=a.currentTime,c=ae[this.chordIndex].root,d=c<35?2*c:c,e=a.createOscillator(),f=a.createGain();e.type="sine",e.frequency.setValueAtTime(1.12*d,b),e.frequency.exponentialRampToValueAtTime(d,b+.16);let g=.12+.07*this.proximity;f.gain.setValueAtTime(1e-4,b),f.gain.linearRampToValueAtTime(g,b+.04),f.gain.exponentialRampToValueAtTime(1e-4,b+.95),e.connect(f),f.connect(this.subFilter),f.connect(this.reverbInput),e.start(b),e.stop(b+1.05)}triggerBowedSwell(){if(!this.playing||!this.ctx||!this.reverbInput)return;let a=this.ctx,b=a.currentTime,c=ae[this.chordIndex],d=c.bowed[Math.floor(Math.random()*c.bowed.length)],e=a.createStereoPanner(),f=(Math.random()>.5?1:-1)*.62;e.pan.setValueAtTime(f,b),e.pan.linearRampToValueAtTime(-(.7*f),b+6.5),e.connect(this.reverbInput);let g=a.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(1.5*d,b),g.Q.setValueAtTime(3.2,b),g.connect(e),[1,2.002].forEach((c,e)=>{let f=a.createOscillator(),h=a.createGain();f.type=0===e?"sawtooth":"sine",f.frequency.setValueAtTime(d*c,b),f.detune.setValueAtTime(-6,b),f.detune.linearRampToValueAtTime(7,b+6.4),h.gain.setValueAtTime(1e-4,b),h.gain.exponentialRampToValueAtTime(0===e?.045:.032,b+2.8),h.gain.exponentialRampToValueAtTime(1e-4,b+6.5),f.connect(h),h.connect(g),f.start(b),f.stop(b+6.7)})}advanceChord(){if(!this.playing||!this.ctx||!this.subOscMain||!this.subOscOct)return;this.chordIndex=(this.chordIndex+1)%ae.length;let a=ae[this.chordIndex],b=this.ctx.currentTime;this.subOscMain.frequency.setTargetAtTime(a.root,b,1.6),this.subOscOct.frequency.setTargetAtTime(2*a.root,b,1.6),this.padVoices.forEach((c,d)=>{let e=a.pad[d%a.pad.length];c.oscA.frequency.setTargetAtTime(e,b,1.6),c.oscB.frequency.setTargetAtTime(e,b,1.6)})}startSchedulers(){if(this.clearTimers(),!this.playing)return;this.chordTimer=window.setInterval(()=>{this.playing&&this.advanceChord()},8400),this.pulseTimer=window.setInterval(()=>{this.playing&&this.triggerSubPulse()},1950);let a=b=>{this.playing&&(this.motifTimer=window.setTimeout(()=>{this.playing&&(this.triggerMysteriousMotif(),a(3100+2900*Math.random()))},b??2400))};a(2300);let b=a=>{this.playing&&(this.swellTimer=window.setTimeout(()=>{this.playing&&(this.triggerBowedSwell(),b(9e3+5500*Math.random()))},a??4800))};b(4200)}clearTimers(){null!==this.chordTimer&&(window.clearInterval(this.chordTimer),this.chordTimer=null),null!==this.pulseTimer&&(window.clearInterval(this.pulseTimer),this.pulseTimer=null),null!==this.motifTimer&&(window.clearTimeout(this.motifTimer),this.motifTimer=null),null!==this.swellTimer&&(window.clearTimeout(this.swellTimer),this.swellTimer=null)}setProximity(a,b=!0){if(this.proximity=Math.min(1,Math.max(0,a)),this.inHero=b,!this.ctx||!this.padFilter||!this.subFilter||!this.proximityGain||!this.playing)return;let c=this.ctx.currentTime,d=440+980*this.proximity,e=120+110*this.proximity;this.padFilter.frequency.setTargetAtTime(d,c,.28),this.subFilter.frequency.setTargetAtTime(e,c,.28);let f=b?1-.5*Math.max(0,(this.proximity-.85)/.15):.34;this.proximityGain.gain.setTargetAtTime(f,c,.35)}async toggle(){return this.playing?(this.pause(),!1):(await this.play(),!0)}async play(){if(this.buildGraph(),!this.ctx||!this.masterGain)return;"suspended"===this.ctx.state&&await this.ctx.resume();let a=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(a),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),a),this.masterGain.gain.exponentialRampToValueAtTime(.38,a+.55),this.playing=!0,this.setProximity(this.proximity,this.inHero),this.triggerAwakeningSting(),this.startSchedulers()}pause(){if(this.clearTimers(),!this.ctx||!this.masterGain){this.playing=!1;return}let a=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(a),this.masterGain.gain.setValueAtTime(Math.max(1e-4,this.masterGain.gain.value),a),this.masterGain.gain.exponentialRampToValueAtTime(1e-4,a+.65),this.playing=!1}sample(a,b){let c=.14+.08*Math.sin(.72*a)+.04*Math.sin(1.61*a),d=.12+.07*Math.sin(.53*a+1.1)+.04*Math.cos(1.18*a),e=.1+.06*Math.sin(1.35*a+2.3)+.04*Math.sin(2.7*a),f=.13+.06*Math.sin(.65*a);if(this.playing&&this.analyser&&this.freqData&&this.timeData&&this.ctx){this.analyser.getByteFrequencyData(this.freqData),this.analyser.getByteTimeDomainData(this.timeData);let a=.5*this.ctx.sampleRate/this.freqData.length,b=(b,c)=>{let d=Math.max(0,Math.floor(b/a)),e=Math.min(this.freqData.length-1,Math.ceil(c/a)),f=0,g=0;for(let a=d;a<=e;a++)f+=this.freqData[a],g++;return g>0?f/(255*g):0},g=b(20,160),h=b(160,1200),i=b(1200,7500),j=0;for(let a=0;a<this.timeData.length;a++){let b=(this.timeData[a]-128)/128;j+=b*b}j=Math.sqrt(j/this.timeData.length),c=Math.min(1,1.45*g+.08),d=Math.min(1,1.65*h+.07),e=Math.min(1,2.2*i+.05),f=Math.min(1,3.4*j+(g+h)*.35)}let g=1-Math.exp(-(6.5*Math.min(.1,b)));return this.smoothed.bass+=(c-this.smoothed.bass)*g,this.smoothed.mid+=(d-this.smoothed.mid)*g,this.smoothed.high+=(e-this.smoothed.high)*g,this.smoothed.amplitude+=(f-this.smoothed.amplitude)*g,{bass:this.smoothed.bass,mid:this.smoothed.mid,high:this.smoothed.high,amplitude:this.smoothed.amplitude,active:this.playing}}destroy(){this.clearTimers(),this.playing=!1,this.ctx&&(this.ctx.close().catch(()=>{}),this.ctx=null,this.analyser=null,this.masterGain=null,this.proximityGain=null,this.padFilter=null,this.subFilter=null,this.reverbInput=null,this.delayInput=null,this.subOscMain=null,this.subOscOct=null,this.padVoices=[])}}let ag=`#version 300 es
precision highp float;
layout(location=0) in vec2 aCorner;
uniform vec2 uOrigin, uPixel, uWidths, uRows, uAtlas, uErosion;
uniform float uHeight;
out vec2 vUv;
flat out float vErosion;
void main() {
  float w = gl_InstanceID == 0 ? uWidths.x : uWidths.y;
  float row = gl_InstanceID == 0 ? uRows.x : uRows.y;
  vErosion = gl_InstanceID == 0 ? uErosion.x : uErosion.y;
  vec2 p = uOrigin + aCorner * vec2(w, uHeight) * uPixel;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  vUv = vec2(aCorner.x * w * 2.0 / uAtlas.x, (row + aCorner.y) * uHeight * 2.0 / uAtlas.y);
}`,ah=`#version 300 es
precision highp float;
uniform sampler2D uFont;
in vec2 vUv;
flat in float vErosion;
out vec4 colour;
void main() {
  vec4 g = texture(uFont, vUv);
  float keep = smoothstep(vErosion - 0.035, vErosion + 0.035, g.r);
  float edge = (1.0 - smoothstep(0.015, 0.07, abs(g.r - vErosion))) * step(0.005, vErosion) * step(vErosion, 0.995);
  colour = vec4(mix(vec3(0.976, 0.969, 0.949), vec3(0.70, 0.53, 0.98), edge * 0.38), g.a * keep * 0.96);
}`,ai=`#version 300 es
precision highp float;
layout(location=0) in vec3 aStart;
layout(location=1) in vec3 aEnd;
uniform vec2 uOrigin, uPixel;
uniform float uElapsed, uDpr;
out float vAlpha;
void main() {
  float birth = aStart.z * 0.62;
  float end = max(birth + 0.14, 0.28 + (1.0 - aEnd.z) * 0.62);
  float p = clamp((uElapsed - birth) / (end - birth), 0.0, 1.0);
  float smoothP = p * p * (3.0 - 2.0 * p);
  float arc = sin(p * 3.14159265);
  vec2 point = uOrigin + (mix(aStart.xy, aEnd.xy, smoothP) + vec2(8.0, -12.0) * arc) * uPixel;
  gl_Position = vec4(point.x * 2.0 - 1.0, 1.0 - point.y * 2.0, 0.0, 1.0);
  gl_PointSize = (1.2 + arc * 1.1) * uDpr;
  vAlpha = arc * 0.55;
}`,aj=`#version 300 es
precision highp float;
in float vAlpha;
out vec4 colour;
void main() {
  float shape = 1.0 - smoothstep(0.12, 0.5, length(gl_PointCoord - 0.5));
  colour = vec4(0.71, 0.55, 1.0, shape * vAlpha);
}`;function ak(a,b,c){let d=Math.imul(a,0x165667b1)+Math.imul(b,0x27d4eb2f)+Math.imul(c,0x4bf19f61)|0;return(d=((d=Math.imul(d^d>>>13,0x4bf19f61))^d>>>16)>>>0)/0xffffffff}function al(a,b,c){let d=(b,c)=>{let d=a.createShader(b);return d?(a.shaderSource(d,c),a.compileShader(d),a.getShaderParameter(d,a.COMPILE_STATUS))?d:(a.deleteShader(d),null):null},e=d(a.VERTEX_SHADER,b),f=d(a.FRAGMENT_SHADER,c);if(!e||!f)return null;let g=a.createProgram();return g?(a.attachShader(g,e),a.attachShader(g,f),a.linkProgram(g),a.deleteShader(e),a.deleteShader(f),a.getProgramParameter(g,a.LINK_STATUS))?g:(a.deleteProgram(g),null):null}function am({words:a,active:d,className:e,wordClassName:f,baselineClassName:g}){let h=(0,c.useRef)(null),i=(0,c.useRef)(null),j=(0,c.useRef)(null),k=(0,c.useRef)(null),l=(0,c.useRef)(null);return(0,c.useEffect)(()=>{let b;if(!d||a.length<2||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let c=h.current,e=i.current,f=j.current,g=k.current,m=l.current;if(!c||!e||!f||!g||!m)return;let n=m.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!1});if(!n){let b=0,c=window.setInterval(()=>{b=(b+1)%a.length,f.textContent=a[b]},3400);return()=>window.clearInterval(c)}let o=al(n,ag,ah),p=al(n,ai,aj);if(!o||!p)return;let q={uOrigin:n.getUniformLocation(o,"uOrigin"),uPixel:n.getUniformLocation(o,"uPixel"),uWidths:n.getUniformLocation(o,"uWidths"),uRows:n.getUniformLocation(o,"uRows"),uAtlas:n.getUniformLocation(o,"uAtlas"),uErosion:n.getUniformLocation(o,"uErosion"),uHeight:n.getUniformLocation(o,"uHeight"),uFont:n.getUniformLocation(o,"uFont")},r={uOrigin:n.getUniformLocation(p,"uOrigin"),uPixel:n.getUniformLocation(p,"uPixel"),uElapsed:n.getUniformLocation(p,"uElapsed"),uDpr:n.getUniformLocation(p,"uDpr")},s=n.createVertexArray(),t=n.createBuffer();n.bindVertexArray(s),n.bindBuffer(n.ARRAY_BUFFER,t),n.bufferData(n.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),n.STATIC_DRAW),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,2,n.FLOAT,!1,0,0);let u=n.createVertexArray(),v=n.createBuffer(),w=n.createBuffer();n.bindVertexArray(u),n.bindBuffer(n.ARRAY_BUFFER,v),n.enableVertexAttribArray(0),n.vertexAttribPointer(0,3,n.FLOAT,!1,0,0),n.bindBuffer(n.ARRAY_BUFFER,w),n.enableVertexAttribArray(1),n.vertexAttribPointer(1,3,n.FLOAT,!1,0,0),n.bindVertexArray(null);let x=n.createTexture(),y=window.matchMedia("(pointer: coarse)").matches?48:96,z=null,A=1,B=1,C=1,D=!1,E=0,F="",G=!0,H=()=>{if(D)return;let b=function(a,b,c,d,e){let f=getComputedStyle(b),g=parseFloat(f.fontSize);if(!g||Number.isNaN(g))return null;let h=parseFloat(f.lineHeight)||1.15*g,i=parseFloat(f.letterSpacing||"0")||-.03*g,j=`${f.fontStyle} ${f.fontWeight} ${g}px ${f.fontFamily}`,k=c.getBoundingClientRect(),l=d.getBoundingClientRect(),m=c.offsetHeight>0?k.height/c.offsetHeight:1,n=m>.01?(l.top-k.top)/m:.85*g,o=n>.2*g&&n<1.4*h?n:.85*g,p=Math.ceil(h+12),q=2*p,r=document.createElement("canvas").getContext("2d");if(!r)return null;r.font=j,r.letterSpacing=`${i}px`;let s=a.map(a=>Math.ceil(r.measureText(a).width+12+6)),t=Math.max(...s,64),u=2*t,v=q*a.length,w=document.createElement("canvas");w.width=u,w.height=v;let x=w.getContext("2d",{willReadFrequently:!0});if(!x)return null;x.clearRect(0,0,u,v),x.scale(2,2),x.font=j,x.letterSpacing=`${i}px`,x.fillStyle="#ffffff",x.textBaseline="alphabetic";for(let b=0;b<a.length;b++)x.fillText(a[b],6,6+o+b*p);let y=x.getImageData(0,0,u,v).data,z=[];for(let b=0;b<a.length;b++){let a=s[b],c=Math.min(u,2*a),d=b*q,f=[];for(let a=0;a<q;a++){let e=.5*a,g=(d+a)*u;for(let d=0;d<c;d++){var A,B,C;let c=(g+d)*4,h=y[c+3],i=.5*d,j=.06+(.65*ak(Math.floor((A=i)/1.5),Math.floor((B=e)/1.5),C=b)+.35*ak(Math.floor(A/5),Math.floor(B/5),C))*.88,k=Math.round(255*j);y[c]=k,y[c+1]=k,y[c+2]=k,h>190&&d%3==0&&a%3==0&&f.push([i,e,j])}}let g=new Float32Array(3*e);if(f.length>0)for(let a=0;a<e;a++){let b=Math.floor(.61803398875*(a+1)%1*f.length),c=f[b];g[3*a]=c[0],g[3*a+1]=c[1],g[3*a+2]=c[2]}z.push({widthCss:a,points:g})}return{atlasW:u,atlasH:v,rowHeightCss:p,maxWordWidthCss:t,pixels:new Uint8Array(y.buffer),entries:z,particleCount:e}}(a,e,c,g,y);b&&(z=b,F="",C=Math.min(2,window.devicePixelRatio||1),A=Math.ceil(b.maxWordWidthCss+8+30),B=Math.ceil(b.rowHeightCss+26+12),m.style.width=`${A}px`,m.style.height=`${B}px`,m.style.left="-14px",m.style.top="-32px",m.width=Math.max(1,Math.round(A*C)),m.height=Math.max(1,Math.round(B*C)),n.viewport(0,0,m.width,m.height),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,x),n.pixelStorei(n.UNPACK_ALIGNMENT,1),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,b.atlasW,b.atlasH,0,n.RGBA,n.UNSIGNED_BYTE,b.pixels))},I=0,J=performance.now(),K=0,L=!1,M=new IntersectionObserver(([a])=>{(G=a.isIntersecting)&&(J=performance.now())});M.observe(c);let N=()=>H();return window.addEventListener("resize",N),(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{b=(()=>{if(D)return;H();let b=window.setTimeout(()=>H(),950);J=performance.now();let d=new URLSearchParams(window.location.search).get("keyword-at"),g=null!==d?Number(d):0/0,h=Number.isFinite(g),i=b=>{if(D)return;let d=(b-J)/1e3;if(J=b,G){h?I=Math.max(0,g):I+=Math.min(.05,Math.max(.001,d));let b=Math.floor(I/3.4)%a.length,i=I%3.4;if(i>=2.5){let d=(b+1)%a.length;((a,b,c)=>{if(!z)return;((a,b)=>{if(!z)return;let c=`${a}:${b}`;F!==c&&(F=c,n.bindBuffer(n.ARRAY_BUFFER,v),n.bufferData(n.ARRAY_BUFFER,z.entries[a].points,n.DYNAMIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,w),n.bufferData(n.ARRAY_BUFFER,z.entries[b].points,n.DYNAMIC_DRAW))})(a,b);let d=Math.min(1,Math.max(0,c/.62)),e=Math.min(1,Math.max(0,(c-.28)/.62)),f=8/A,g=26/B,h=1/A,i=1/B;n.viewport(0,0,m.width,m.height),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.disable(n.DEPTH_TEST),n.depthMask(!1),n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),n.useProgram(o),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,x),n.uniform1i(q.uFont,0),n.uniform2f(q.uOrigin,f,g),n.uniform2f(q.uPixel,h,i),n.uniform2f(q.uWidths,z.entries[a].widthCss,z.entries[b].widthCss),n.uniform2f(q.uRows,a,b),n.uniform2f(q.uAtlas,z.atlasW,z.atlasH),n.uniform2f(q.uErosion,-.04+1.08*d,1.04-1.08*e),n.uniform1f(q.uHeight,z.rowHeightCss),n.bindVertexArray(s),n.drawArraysInstanced(n.TRIANGLES,0,6,2),n.useProgram(p),n.uniform2f(r.uOrigin,f,g),n.uniform2f(r.uPixel,h,i),n.uniform1f(r.uElapsed,c),n.uniform1f(r.uDpr,C),n.bindVertexArray(u),n.drawArrays(n.POINTS,0,z.particleCount),n.bindVertexArray(null)})(b,d,i-2.5),L||(L=!0,e.style.visibility="hidden",c.dataset.phase="dissolving")}else(L||K!==b)&&(L=!1,K=b,f.textContent=a[b],e.style.visibility="visible",c.dataset.phase="holding",c.dataset.word=a[b],n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT))}E=requestAnimationFrame(i)};return E=requestAnimationFrame(i),()=>window.clearTimeout(b)})()}),()=>{D=!0,b?.(),cancelAnimationFrame(E),M.disconnect(),window.removeEventListener("resize",N),n.deleteTexture(x),n.deleteBuffer(t),n.deleteBuffer(v),n.deleteBuffer(w),n.deleteVertexArray(s),n.deleteVertexArray(u),n.deleteProgram(o),n.deleteProgram(p)}},[d,a]),(0,b.jsxs)("span",{ref:h,className:e,"aria-hidden":"true","data-hero-keywords":"true","data-keyword-effect":"ready","data-phase":"holding","data-word":a[0]??"",style:{position:"relative"},children:[(0,b.jsxs)("span",{ref:i,className:f,children:[(0,b.jsx)("span",{ref:j,children:a[0]??""}),(0,b.jsx)("i",{ref:k,className:g})]}),(0,b.jsx)("canvas",{ref:l,"aria-hidden":"true",style:{position:"absolute",pointerEvents:"none",display:"block",maxWidth:"none",maxInlineSize:"none"}})]})}var an=a.i(66208);let ao=["diving","holding","dissolving","arriving","fallback","complete"];function ap({onActive:a}){let f=(0,c.useRef)(null),g=(0,c.useRef)(null),i=(0,c.useRef)(null),j=(0,c.useRef)(null),[k,l]=(0,c.useState)("booting"),[n,o]=(0,c.useState)(0),[p,q]=(0,c.useState)(!0),[r,s]=(0,c.useState)(!1),[t,u]=(0,c.useState)("start"),[x,z]=(0,c.useState)(!1),[A,B]=(0,c.useState)(!1),[C,D]=(0,c.useState)(!0),E=(0,c.useRef)(null),F=(0,c.useRef)(null),G=ao.includes(k);(0,c.useEffect)(()=>a(G),[G,a]),(0,c.useEffect)(()=>{document.documentElement.dataset.heroScrolling=String(x)},[x]),(0,c.useEffect)(()=>{let a=null,b=new af;E.current=b,D(!1);let c=window.matchMedia("(max-aspect-ratio: 17/20)").matches;try{(a=new ad(i.current,c?"/media/hero/hero-mobile.webp":"/media/hero/hero-desktop.webp")).focus=c?[.5,.56]:[.5,.62],a.audioSampler=(a,c)=>b.sample(a,c),a.onReady=()=>s(!0),a.start(),a.ready&&s(!0)}catch(b){console.error("[SanctuaryRenderer] init failed:",b),a=null}let d=f.current,g=e.f.create({trigger:d,start:"top top",end:()=>`+=${d.offsetHeight-window.innerHeight}`,onUpdate:c=>{a&&(a.walk=c.progress),b.setProximity(c.progress,c.isActive||c.progress<.98);let d=window.scrollY-c.start,e=c.end-c.start;u(d<=0?"start":d<e-1?"walking":"complete"),z(c.isActive&&window.scrollY>c.start+2)},onLeave:()=>{z(!1),b.setProximity(1,!1)},onToggle:c=>{let d=c.isActive||c.progress<1;a?.setVisible(d),b.setProximity(c.progress,d)}}),h=new IntersectionObserver(([b])=>a?.setVisible(b.isIntersecting),{threshold:0});return h.observe(d),()=>{g.kill(),h.disconnect(),a?.destroy(),b.destroy(),E.current=null}},[]),(0,c.useEffect)(()=>{let a=f.current,b=g.current,c=b.querySelector("[data-depth=back]"),d=b.querySelector("[data-depth=front]"),e=h.f.context(()=>{let e=document.querySelector("[data-about-inner]"),f=h.f.timeline({scrollTrigger:{trigger:a,start:"bottom bottom",end:"+=100%",scrub:1.4,pin:a,pinSpacing:!1,anticipatePin:1}});f.fromTo(b,{clipPath:"circle(150% at 50% 50%)",scale:1,filter:"blur(0px)",autoAlpha:1},{clipPath:"circle(0% at 50% 50%)",scale:1.1,filter:"blur(14px)",autoAlpha:0,ease:"power2.in"},0),c&&f.fromTo(c,{scale:1,yPercent:0},{scale:1.06,yPercent:-2,ease:"power1.in"},0),d&&f.fromTo(d,{scale:1,yPercent:0,autoAlpha:1},{scale:1.34,yPercent:-12,autoAlpha:0,ease:"power2.in"},0),e&&f.fromTo(e,{scale:1.12,filter:"blur(10px)",autoAlpha:.15},{scale:1,filter:"blur(0px)",autoAlpha:1,ease:"power2.out",onUpdate(){e.dataset.ghost=String(.5>Number(h.f.getProperty(e,"opacity")))}},.12)});return()=>e.revert()},[]),(0,c.useEffect)(()=>{let a=(0,d.d)(),b=null,c={progress:0,rupture:0,palette:0,dive:0,dissolve:0},f=-1,g=()=>{let a=Math.round(100*Math.min(1,Math.max(0,c.progress)));a!==f&&(f=a,o(a)),b&&Object.assign(b.state,c)},i=()=>{(0,d.l)(),requestAnimationFrame(()=>{b?.destroy(),b=null,l("complete"),q(!1),e.f.refresh()})};if(a){o(100),l("arriving"),h.f.to(F.current,{opacity:0,duration:.15,onComplete:i});return}let k=()=>{b?.destroy(),b=null,l("fallback");let a=h.f.timeline({onComplete:i});a.to(c,{progress:1,rupture:1,palette:1,duration:.5,ease:"sine.inOut",onUpdate:g}),a.to(F.current,{opacity:0,duration:.62,ease:"power2.out"},.12),a.call(()=>l("arriving"),[],.28)};try{(b=new y(j.current)).start()}catch{k();return}let m=!1,n=window.setTimeout(()=>{m||k()},900),p=null;return b.onFirstFrame=()=>{m=!0,window.clearTimeout(n),l("loading"),(p=h.f.timeline({onComplete:i})).to(c,{progress:.38,duration:.75,ease:"power1.out",onUpdate:g},0),p.to(c,{palette:1,duration:1.45,ease:"sine.inOut",onUpdate:g},.15),p.to(c,{rupture:.32,duration:.72,ease:"sine.inOut",onUpdate:g,onStart:()=>l("rupturing")},.55),p.to(c,{progress:.66,duration:.55,ease:"sine.inOut",onUpdate:g},.75),p.to(c,{progress:.89,duration:.42,ease:"power1.inOut",onUpdate:g},1.3),p.to(c,{progress:1,rupture:1,duration:.36,ease:"power3.in",onUpdate:g},1.72),p.to(c,{dive:1,duration:.46,ease:"power2.in",onUpdate:g,onStart:()=>l("diving")},1.96),p.call(()=>{o(100),l("holding"),p?.pause(),e.f.refresh(),requestAnimationFrame(()=>requestAnimationFrame(()=>p?.resume()))},[],2.08),p.to(c,{dissolve:1,duration:.82,ease:"power2.inOut",onUpdate:g,onStart:()=>l("dissolving")},2.12),p.call(()=>{b?.suspend(),l("arriving")},[],2.94),p.to(F.current,{opacity:0,duration:.18,ease:"none"},2.96)},()=>{window.clearTimeout(n),p?.kill(),b?.destroy()}},[]);let H=G&&"start"===t;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{ref:f,className:v.default.shell,"data-phase":k,"data-scene":"hero","data-hero-animation":"sanctuary",children:(0,b.jsx)("div",{className:v.default.arrival,"aria-hidden":"true",children:(0,b.jsxs)("div",{ref:g,className:v.default.arrivalScale,"data-hero-inner":"true",children:[(0,b.jsxs)("div",{className:w.default.scene,"data-effect-state":r?"ready":"waiting","data-depth":"back","aria-hidden":"true",children:[(0,b.jsxs)("picture",{className:w.default.poster,children:[(0,b.jsx)("source",{media:"(max-aspect-ratio: 17/20)",srcSet:"/media/hero/hero-mobile.webp"}),(0,b.jsx)("img",{src:"/media/hero/hero-desktop.webp",alt:"",decoding:"async"})]}),(0,b.jsx)("canvas",{ref:i,className:w.default.canvas,tabIndex:-1})]}),(0,b.jsxs)("div",{className:m.default.interface,"data-active":G,"data-depth":"front",children:[(0,b.jsx)("div",{className:m.default.heroCopy,children:(0,b.jsxs)("div",{className:m.default.heroText,children:[(0,b.jsxs)("h1",{className:m.default.title,children:[(0,b.jsxs)("span",{className:m.default.name,children:[an.M.heroName,"."]}),(0,b.jsx)("span",{className:m.default.role,children:an.M.role})]}),(0,b.jsx)("p",{className:m.default.focus,children:(0,b.jsxs)("span",{className:m.default.focusOriginal,children:[(0,b.jsx)("span",{className:m.default.focusLead,children:an.M.focusLead}),(0,b.jsx)(am,{words:an.M.keywords,active:G,className:m.default.keywordStage,wordClassName:m.default.keywordWord,baselineClassName:m.default.keywordBaseline})]})}),(0,b.jsxs)("p",{className:`${m.default.scrollCue} ${m.default.startScrollCue}`,"data-visible":H,"aria-hidden":"true",children:[(0,b.jsx)("svg",{viewBox:"0 0 12 20","aria-hidden":"true",children:(0,b.jsx)("path",{d:"M6 2v14M2 12l4 4 4-4"})}),(0,b.jsx)("span",{className:m.default.scrollCueMouse,children:"Scroll to explore"}),(0,b.jsx)("span",{className:m.default.scrollCueTouch,children:"Swipe to explore"})]})]})}),C&&(0,b.jsxs)("button",{type:"button",className:m.default.soundToggle,"data-active":G,"data-playing":A,"aria-pressed":A,"aria-label":A?"Mute ambient reactive audio":"Enable ambient reactive audio",onClick:async()=>{if(E.current)try{let a=await E.current.toggle();B(a)}catch{D(!1)}},children:[(0,b.jsxs)("span",{className:m.default.soundBars,"aria-hidden":"true",children:[(0,b.jsx)("i",{}),(0,b.jsx)("i",{}),(0,b.jsx)("i",{})]}),(0,b.jsx)("span",{children:A?"Sound on":"Sound off"})]}),(0,b.jsxs)("p",{className:`${m.default.edgeCredit} ${m.default.madeBy}`,children:[(0,b.jsxs)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,b.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,b.jsx)("path",{d:"M3 12h18M12 3c2.6 2.5 4 5.5 4 9s-1.4 6.5-4 9c-2.6-2.5-4-5.5-4-9s1.4-6.5 4-9Z"})]}),(0,b.jsx)("span",{children:"Arjun Aadhith · © 2026"})]})]})]})})}),(0,b.jsxs)("p",{className:`${m.default.scrollCue} ${m.default.walkScrollCue}`,"data-visible":x&&"walking"===t,"aria-hidden":"true",children:[(0,b.jsx)("span",{className:m.default.scrollCueMouse,children:"Keep scrolling"}),(0,b.jsx)("span",{className:m.default.scrollCueTouch,children:"Keep swiping"}),(0,b.jsx)("svg",{viewBox:"0 0 12 20","aria-hidden":"true",children:(0,b.jsx)("path",{d:"M6 2v14M2 12l4 4 4-4"})})]}),p&&(0,b.jsxs)("div",{ref:F,className:v.default.overlay,"data-phase":k,"data-preloader-overlay":"true",children:["fallback"===k&&(0,b.jsx)("div",{className:v.default.fallbackPortal}),(0,b.jsx)("canvas",{ref:j,className:v.default.canvas,"data-portal-canvas":"true",tabIndex:-1}),(0,b.jsxs)("div",{className:v.default.hud,role:"progressbar","aria-label":"Portal intro sequence","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":n,children:[(0,b.jsxs)("span",{className:v.default.percentage,children:[String(n).padStart(3,"0"),"%"]}),(0,b.jsx)("span",{className:v.default.visuallyHidden,"aria-live":"polite",children:n<58?"Stabilizing the portal":n<84?"Gathering energy":n<100?"Rupture imminent":"Crossing over"})]})]})]})}var aq=a.i(38246),ar=a.i(19811),as=a.i(33563),at=a.i(48536),au=a.i(68954),av=a.i(58218),aw=a.i(18361);function ax({items:a,active:d}){let e=(0,c.useRef)(null),f=(0,c.useRef)(null),g=(0,c.useRef)(null),[h,i]=(0,c.useState)(0),[j,l]=(0,c.useState)(!1),m=(0,c.useRef)(0),n=3.4*a.length,{open:o}=k();(0,c.useEffect)(()=>{if(!d)return;let a=0,b=performance.now(),c=!0,f=new IntersectionObserver(([a])=>c=a.intersectionRatio>=.4,{threshold:[0,.4,1]});f.observe(e.current);let h=d=>{let e=Math.min(.1,(d-b)/1e3);b=d,c&&(m.current=(m.current+e)%n,g.current&&(g.current.style.transform=`scaleX(${m.current/n})`),i(m.current)),a=requestAnimationFrame(h)};return a=requestAnimationFrame(h),()=>{cancelAnimationFrame(a),f.disconnect()}},[d,n]),(0,c.useEffect)(()=>{let a=e.current,b=f.current;if(!a||!b||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let c={x:0,y:0,s:.4},d={x:0,y:0,s:.4},g=0,h=!1,i=performance.now(),j=()=>{b.style.transform=`translate3d(${d.x.toFixed(2)}px, ${d.y.toFixed(2)}px, 0px) scale(${d.s.toFixed(3)})`},k=a=>{let b=Math.min(.05,(a-i)/1e3);i=a;let e=Math.hypot(c.x-d.x,c.y-d.y),f=Math.abs(c.s-d.s),l=1-Math.exp(-16*b),m=1-Math.exp(-14*b);d.x+=(c.x-d.x)*l,d.y+=(c.y-d.y)*l,d.s+=(c.s-d.s)*m,j(),g=h||e>.5||f>.01?requestAnimationFrame(k):0},m=b=>{let d=a.getBoundingClientRect();c.x=Math.min(d.width,Math.max(0,b.clientX-d.left)),c.y=Math.min(d.height,Math.max(0,b.clientY-d.top))},n=a=>{h=!0,m(a),d.x=c.x,d.y=c.y,d.s=.4,c.s=1,j(),l(!0),g||(i=performance.now(),g=requestAnimationFrame(k))},o=a=>{m(a),h||(h=!0,c.s=1,l(!0)),g||(i=performance.now(),g=requestAnimationFrame(k))},p=()=>{h=!1,c.s=.4,l(!1),g||(i=performance.now(),g=requestAnimationFrame(k))};return a.addEventListener("pointerenter",n),a.addEventListener("pointermove",o),a.addEventListener("pointerleave",p),()=>{cancelAnimationFrame(g),a.removeEventListener("pointerenter",n),a.removeEventListener("pointermove",o),a.removeEventListener("pointerleave",p)}},[]);let p=Math.floor(h/3.4)%a.length,q=a[p]??a[0];return(0,b.jsx)("figure",{className:aw.default.reel,"data-cover-reveal":"true","data-cover-media":"true",children:(0,b.jsxs)("div",{ref:e,className:aw.default.stage,children:[(0,b.jsx)("button",{type:"button",className:aw.default.frame,"aria-label":`View ${q?.title||q?.alt||"frontend project"}`,onClick:b=>o({items:a.map(a=>({src:a.src,alt:a.alt,href:a.href})),origin:b.currentTarget,index:p,hideBar:!0,cleanFrame:!0,viewCursorRedirect:!0}),children:a.map((a,c)=>(0,b.jsx)("img",{src:a.src,alt:a.alt,className:aw.default.film,loading:"lazy",draggable:!1,style:{position:"absolute",inset:0,opacity:+(c===p),transition:"opacity 0.65s cubic-bezier(.16,1,.3,1)"}},a.src))}),(0,b.jsx)("div",{ref:f,className:aw.default.pjCursor,"data-visible":j,"aria-hidden":"true",children:(0,b.jsxs)("span",{className:aw.default.pjCursorLabel,children:["VIEW",(0,b.jsxs)("svg",{width:"11",height:"11",viewBox:"0 0 11 11",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:aw.default.pjCursorArrow,children:[(0,b.jsx)("line",{x1:"1",y1:"10",x2:"10",y2:"1",stroke:"#000",strokeWidth:"1.6",strokeLinecap:"round"}),(0,b.jsx)("polyline",{points:"4,1 10,1 10,7",fill:"none",stroke:"#000",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]})]})}),(0,b.jsx)("span",{className:aw.default.edge,"aria-hidden":"true",children:(0,b.jsx)("span",{ref:g,className:aw.default.edgeFill})})]})})}let ay=[{src:"/media/ill/i5.webp",w:"clamp(5.5rem, 7.5vw, 7.2rem)"},{src:"/media/ill/i9.webp",w:"clamp(6rem, 8.5vw, 8rem)"},{src:"/media/ill/i11.webp",w:"clamp(5rem, 7vw, 6.7rem)"}],az=[{src:"/media/ui/1.webp",w:"clamp(10rem, 15vw, 14.5rem)"},{src:"/media/ui/7.webp",w:"clamp(11rem, 17vw, 16rem)"},{src:"/media/ui/3.webp",w:"clamp(9rem, 14vw, 13rem)"}];function aA({text:a}){let c=a.split(" ");return(0,b.jsx)(b.Fragment,{children:c.map((a,d)=>(0,b.jsxs)("span",{children:[(0,b.jsx)("span",{className:as.default.word,"aria-hidden":"true",children:(0,b.jsx)("span",{className:as.default.wordInner,"data-reveal":"word",children:a})}),d<c.length-1?" ":""]},d))})}function aB({label:a,src:c,objectPosition:d,feature:e,onOpen:f}){return(0,b.jsxs)("button",{type:"button",className:`${as.default.chip} ${e?as.default.chipFeature:""}`,"data-hidden":"false","aria-label":`Open ${a}`,onClick:a=>f(a.currentTarget),children:[(0,b.jsxs)("span",{className:as.default.chipMedia,"aria-hidden":"true",children:[(0,b.jsx)("img",{src:c,alt:"",loading:"lazy",style:{objectPosition:d||"50% 50%"}}),(0,b.jsx)("span",{className:as.default.chipPlay,children:(0,b.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:(0,b.jsx)("path",{fill:"currentColor",d:"M10 4H4v6h2V6h4V4Zm10 0h-6v2h4v4h2V4ZM6 14H4v6h6v-2H6v-4Zm14 0h-2v4h-4v2h6v-6Z"})})})]}),(0,b.jsx)("span",{className:as.default.chipLabel,"aria-hidden":"true",children:a})]})}function aC({tone:a,duplicate:c,media:d}){let e=c?"p":"h2";return(0,b.jsxs)("section",{className:at.default.outro,"aria-label":c?void 0:an.v.title,"aria-hidden":c||void 0,"data-outro-tone":a,"data-scene":c?void 0:"on-the-clock",children:[d&&(0,b.jsx)("div",{className:at.default.outroMedia,children:d}),(0,b.jsxs)("div",{className:at.default.outroLayout,"data-outro-content":c?"duplicate":"base","data-threshold-copy":c||void 0,children:[(0,b.jsx)(e,{className:at.default.outroTitle,children:an.v.title}),(0,b.jsx)("p",{className:at.default.outroHandoff,"data-outro-handoff":"true",children:an.v.handoff})]})]})}function aD(){let a=(0,c.useRef)(null),e=(0,c.useRef)(null),[f,g]=(0,c.useState)("idle"),[j,l]=(0,c.useState)(!1),{open:m}=k(),{transitionTo:n}=(0,i.usePageTransition)();(0,c.useEffect)(()=>{let a=e.current,b=h.f.context(()=>{let b=a.querySelectorAll("[data-reveal=word]"),c=a.querySelectorAll("[data-reveal=chip]"),d=a.querySelector("[data-reveal=cta]"),e=h.f.timeline({defaults:{ease:"power3.out"},scrollTrigger:{trigger:a,start:"top 86%",end:"top 24%",scrub:.65}});e.fromTo(b,{yPercent:114},{yPercent:0,duration:.56,stagger:.032},0),e.fromTo(c,{autoAlpha:0,scale:.82,y:12},{autoAlpha:1,scale:1,y:0,duration:.54,ease:"power3.out",stagger:.07},.16),d&&e.fromTo(d,{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.44,ease:"power3.out"},.48)},a);return()=>b.revert()},[]),(0,c.useEffect)(()=>{let b=a.current;if((0,d.d)())return;let c=b.querySelector("[data-shift-face=enter]"),e=b.querySelector("[data-shift-face=from]"),f=b.querySelector("[data-shift-face=to]"),i=b.querySelector("[data-shift-void]"),j=b.querySelector("[data-work-threshold]"),k=b.querySelector("[data-threshold-white]"),m=b.querySelectorAll("[data-threshold-copy]"),n=b.querySelector("[data-cover-title]"),o=b.querySelector("[data-cover-media]"),p="0rem 3.5rem 7rem rgba(2,2,6,.62)",q="0rem 0rem 0rem rgba(2,2,6,0)",r=document.documentElement,s=()=>{if(!window.matchMedia("(max-width: 46rem) and (orientation: portrait)").matches)return"polygon(0% 100%, 16% 86%, 34% 69%, 55% 49%, 76% 28%, 100% 0%, 100% 100%, 0% 100%)";let a=Math.min(100,window.innerWidth/window.innerHeight*Math.tan(40*Math.PI/180)*100),b=[0,16,34,55,76,100].map(b=>`${b}% ${100-b*a/100}%`);return`polygon(${b.join(", ")}, 100% 100%, 0% 100%)`},t=h.f.context(()=>{let a=(0,d.x)(n);h.f.set([c,e,f],{transformPerspective:1400,transformOrigin:"50% 50%"}),h.f.set(e,{autoAlpha:0,rotationY:-90,rotationZ:-7,scale:.46,borderRadius:26,boxShadow:p}),h.f.set(f,{autoAlpha:0}),h.f.set(j,{autoAlpha:0}),h.f.set(o,{autoAlpha:0,y:30});let t=h.f.timeline({defaults:{ease:"none"},scrollTrigger:{id:"universe-panel",trigger:b,start:"top top",end:()=>`+=${Math.round(3.58*d.i*100)}%`,scrub:window.matchMedia("(max-width: 46rem) and (orientation: portrait)").matches?1.32:1.05,invalidateOnRefresh:!0,onToggle:a=>b.dataset.shiftBackdrop=String(a.isActive)}});t.fromTo(c,{scale:1,borderRadius:0},{scale:.46,borderRadius:26,duration:.46,ease:"sine.inOut"},.14),t.fromTo(c,{boxShadow:q},{boxShadow:p,duration:.46},.14),t.fromTo(c,{rotationZ:0},{rotationZ:-7,duration:.32,ease:"sine.inOut"},.25),t.to(c,{rotationZ:0,duration:.28,ease:"sine.inOut"},.56),t.fromTo(c,{rotationY:0},{rotationY:90,duration:.3,ease:"power2.in"},.39),t.set(c,{autoAlpha:0},.14+.55),t.fromTo(i,{autoAlpha:.25,scale:1.22},{autoAlpha:1,scale:1,duration:.56,ease:"power2.out"},.14),t.to(e,{rotationZ:0,duration:.28,ease:"sine.inOut"},.56),t.set(e,{autoAlpha:1},.14+.55),t.to(e,{rotationY:0,duration:.3,ease:"power2.out"},.14+.55),t.to(e,{scale:1,borderRadius:0,boxShadow:q,duration:.3,ease:"sine.inOut"},.76),t.call(()=>r.dataset.shiftImmersive="false",[],.16),t.call(()=>r.dataset.shiftImmersive="true",[],.17),t.call(()=>r.dataset.shiftImmersive="true",[],1.05),t.call(()=>r.dataset.shiftImmersive="false",[],1.06),t.call(()=>g("idle"),[],1.39),t.set(j,{autoAlpha:1},1.4),t.call(()=>g("opening"),[],1.38+.021),t.fromTo(k,{clipPath:"polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 100%, 0% 100%)"},{clipPath:s,duration:.5,ease:"sine.in"},1.42),t.call(()=>g("opening"),[],1.89),t.call(()=>g("active"),[],1.9),t.to(k,{clipPath:"polygon(0% 0%, 16% 0%, 34% 0%, 55% 0%, 76% 0%, 100% 0%, 100% 100%, 0% 100%)",duration:.5,ease:"sine.out"},1.92),t.call(()=>g("active"),[],2.19),t.call(()=>g("closing"),[],1.38+.82),t.set(f,{autoAlpha:1},2.36),t.to(m,{autoAlpha:0,duration:.14,ease:"power2.out"},2.38),t.to(j,{autoAlpha:0,duration:.18,ease:"power1.out"},1.38+1.14),t.set(e,{autoAlpha:0},1.38+1.3),t.add((0,d.w)(a.chars),2.58),t.fromTo(o,{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:.3,ease:"power2.out",onUpdate(){l(this.progress()>0)}},1.38+1.84),t.call(()=>g("complete"),[],1.38+1.8),t.set({},{},3.58)},b);return()=>{t.revert(),r.dataset.shiftImmersive="false"}},[]),(0,c.useEffect)(()=>{if("active"!==f||!window.matchMedia("(hover: hover) and (pointer: fine)").matches||(0,d.d)())return;let b=a.current,c=Array.from(b.querySelectorAll("[data-trail-kind=short]")),e=Array.from(b.querySelectorAll("[data-trail-kind=landscape]")),g=-999,i=-999,j={x:window.innerWidth/2,y:window.innerHeight/2},k={...j},l=0,m=0,n=10,o=[],p=()=>{j.x+=(k.x-j.x)*.1,j.y+=(k.y-j.y)*.1};h.f.ticker.add(p);let q=a=>{if(k.x=a.clientX,k.y=a.clientY,118>Math.hypot(a.clientX-g,a.clientY-i))return;g=a.clientX,i=a.clientY;let b=a.clientX/window.innerWidth+a.clientY/window.innerHeight>=1,d=b?e:c,f=d[(b?m++:l++)%d.length];if(o.length>=2){let a=o.shift();h.f.to(a,{autoAlpha:0,scale:.92,duration:.18,overwrite:!0})}o.push(f),h.f.killTweensOf(f),h.f.set(f,{autoAlpha:1,rotation:h.f.utils.random(-4,4),scale:.96,x:j.x,y:j.y,xPercent:-50,yPercent:-50,zIndex:++n}),h.f.to(f,{x:a.clientX,y:a.clientY,scale:1,duration:.78,ease:"expo.out"}),h.f.to(f,{autoAlpha:0,duration:.66,ease:"power1.out",delay:1.48}),h.f.to(f,{scale:.9,duration:.66,ease:"power2.out",delay:1.48})};return window.addEventListener("pointermove",q),()=>{window.removeEventListener("pointermove",q),h.f.ticker.remove(p),[...c,...e].forEach(a=>h.f.to(a,{autoAlpha:0,duration:.2}))}},[f]);let o=a=>b=>m({items:[{src:a.src,alt:a.label}],origin:b,caption:a.label,context:a.context});return(0,b.jsx)("div",{id:"about",ref:a,className:ar.default.runway,"data-universe-shift":"panel","data-shift-gesture":"panel","data-nav-section":"about","data-shift-enter":"true","data-threshold-state":f,children:(0,b.jsxs)("div",{className:ar.default.viewport,children:[(0,b.jsx)("div",{className:ar.default.void,"data-shift-void":"true","aria-hidden":"true",children:(0,b.jsx)("span",{style:{position:"absolute",inset:"-20%",background:"radial-gradient(circle at 50% 45%, #0b1030 0%, #000 60%)",opacity:.9}})}),(0,b.jsx)("div",{className:ar.default.face,"data-shift-face":"enter","data-nav-tone":"light",children:(0,b.jsx)("div",{className:ar.default.gateShape,children:(0,b.jsx)("div",{className:ar.default.gateInner,children:(0,b.jsxs)("section",{ref:e,className:as.default.reel,"aria-label":"About Arjun","data-scene":"about",children:[(0,b.jsx)("h2",{className:"sr-only",children:"About Arjun"}),(0,b.jsxs)("div",{className:as.default.inner,"data-about-inner":"true",children:[(0,b.jsxs)("p",{className:as.default.lead,children:[(0,b.jsxs)("span",{className:"sr-only",children:[an.K.leadWords.join(" ")," Arjun."]}),an.K.leadWords.map((a,c)=>(0,b.jsxs)("span",{children:[(0,b.jsx)("span",{className:as.default.word,"aria-hidden":"true",children:(0,b.jsx)("span",{className:as.default.wordInner,"data-reveal":"word",children:a})})," "]},c)),(0,b.jsx)("span",{className:as.default.chipWrap,"data-reveal":"chip",children:(0,b.jsx)(aB,{label:an.K.feature.label,src:an.K.feature.src,objectPosition:an.K.feature.objectPosition,feature:!0,onOpen:a=>m({items:[{src:an.K.feature.src,alt:"Arjun Aadhith — Creative Designer",href:"/about"}],origin:a,caption:"Arjun Aadhith",context:"Creative Designer",href:"/about",viewCursorRedirect:!0})})})]}),(0,b.jsxs)("p",{className:as.default.paragraph,children:[(0,b.jsx)("span",{className:"sr-only",children:an.K.segments.map(a=>a.text).join(" ")}),an.K.segments.map((a,c)=>{let d=c===an.K.segments.length-1,e=a.text.split(" "),f=d&&e.length>1?e.slice(0,-1).join(" "):a.text,g=d&&e.length>1?e[e.length-1]:null;return(0,b.jsxs)("span",{children:[(0,b.jsx)(aA,{text:f})," ",g?(0,b.jsxs)("span",{style:{whiteSpace:"nowrap"},children:[(0,b.jsx)("span",{className:as.default.word,"aria-hidden":"true",children:(0,b.jsx)("span",{className:as.default.wordInner,"data-reveal":"word",children:g})})," ",(0,b.jsx)("span",{className:`${as.default.chipWrap} ${as.default.chipWrapInline}`,"data-reveal":"chip",children:(0,b.jsx)(aB,{label:a.chip.label,src:a.chip.src,objectPosition:a.chip.objectPosition,onOpen:o(a.chip)})})]}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:`${as.default.chipWrap} ${as.default.chipWrapInline}`,"data-reveal":"chip",children:(0,b.jsx)(aB,{label:a.chip.label,src:a.chip.src,objectPosition:a.chip.objectPosition,onOpen:o(a.chip)})})," "]})]},c)})]}),(0,b.jsx)("div",{className:as.default.ctaRow,"data-reveal":"cta",children:(0,b.jsxs)(aq.default,{href:"/about",className:as.default.moreCta,onClick:a=>{a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||0!==a.button||(a.preventDefault(),n("/about",{label:"About Me"}))},children:[(0,b.jsx)("span",{className:as.default.moreCtaText,children:"More about me"}),(0,b.jsx)("span",{className:as.default.moreCtaArrow,"aria-hidden":"true",children:"↗"})]})})]})]})})})}),(0,b.jsx)("div",{className:ar.default.face,"data-shift-face":"from","data-nav-tone":"dark",children:(0,b.jsx)("div",{className:ar.default.gateShape,children:(0,b.jsx)("div",{className:ar.default.gateInner,children:(0,b.jsx)(aC,{tone:"light"})})})}),(0,b.jsx)("div",{className:ar.default.face,"data-shift-face":"to","data-nav-tone":"light",children:(0,b.jsx)("div",{className:ar.default.gateShape,children:(0,b.jsx)("div",{className:ar.default.gateInner,children:(0,b.jsx)("section",{className:av.default.cover,"data-scene":"selected-cover",children:(0,b.jsxs)("div",{className:av.default.coverCopy,"data-cover-copy":"true",children:[(0,b.jsx)("h2",{className:av.default.coverTitle,children:(0,b.jsx)("span",{"data-cover-title":"true",children:an.v.coverTitle})}),(0,b.jsx)(ax,{items:an.i.map(a=>({src:a.src,alt:a.alt,label:a.label,title:a.title,context:a.context,href:a.href})),active:j})]})})})})}),(0,b.jsxs)("div",{className:au.default.threshold,"data-work-threshold":"true","aria-hidden":"true",children:[(0,b.jsx)("div",{className:au.default.blackField,"data-threshold-black":"true",children:(0,b.jsx)(aC,{tone:"light",duplicate:!0,media:(0,b.jsx)("div",{className:au.default.trail,"aria-hidden":"true",children:ay.map((a,c)=>(0,b.jsx)("figure",{className:au.default.trailItem,"data-trail-kind":"short",style:{"--trail-ratio":"9 / 16","--trail-width":a.w},children:(0,b.jsx)("img",{className:au.default.trailVideo,src:a.src,alt:"",loading:"lazy"})},c))})})}),(0,b.jsx)("div",{className:au.default.whiteField,"data-threshold-white":"true",children:(0,b.jsx)(aC,{tone:"dark",duplicate:!0,media:(0,b.jsx)("div",{className:au.default.trail,"aria-hidden":"true",children:az.map((a,c)=>(0,b.jsx)("figure",{className:au.default.trailItem,"data-trail-kind":"landscape",style:{"--trail-ratio":"664 / 379","--trail-width":a.w,"--trail-radius":"6.02% / 10.55%"},children:(0,b.jsx)("img",{className:au.default.trailVideo,src:a.src,alt:"",loading:"lazy"})},c))})})})]})]})})}var aE=a.i(95784);function aF({project:a,onClose:e}){let g=(0,c.useRef)(null);if((0,c.useEffect)(()=>{if(!a)return;(0,d.j)(),document.documentElement.style.overflow="hidden";let b=g.current;b&&(b.scrollTop=0,h.f.fromTo(b,{opacity:0,y:24},{opacity:1,y:0,duration:.42,ease:"power3.out",clearProps:"transform"}));let c=b?Array.from(b.querySelectorAll("[data-cs-slide]")):[],f=new IntersectionObserver(a=>{a.forEach(a=>{a.isIntersecting&&(a.target.setAttribute("data-visible","true"),f.unobserve(a.target))})},{root:b,rootMargin:"140px 0px",threshold:.01});c.forEach((a,b)=>{b<3?a.setAttribute("data-visible","true"):f.observe(a)});let i=a=>{"Escape"===a.key&&(a.preventDefault(),e())};return window.addEventListener("keydown",i),()=>{f.disconnect(),window.removeEventListener("keydown",i),document.documentElement.style.overflow="",(0,d.p)()}},[a,e]),!a||"u"<typeof document)return null;let{background:i,theme:j,gap:k,radius:l,slides:m}=a.caseStudy;return(0,f.createPortal)((0,b.jsxs)("div",{ref:g,className:aE.default.page,role:"dialog","aria-modal":"true","aria-label":`${a.title} — ${a.discipline} Case Study`,"data-theme":j,"data-lenis-prevent":!0,style:{background:i,"--cs-gap":`${k}px`,"--cs-radius":`${l}px`},children:[(0,b.jsxs)("button",{type:"button",className:aE.default.closeFloat,onClick:e,"aria-label":"Close case study",children:[(0,b.jsx)("span",{}),(0,b.jsx)("span",{})]}),(0,b.jsx)("div",{className:aE.default.stack,children:m.map((a,c)=>{let d=`${c%5*.05}s`;return"figma"===a.type?(0,b.jsx)("div",{className:`${aE.default.slideWrap} ${aE.default.figmaWrap}`,"data-cs-slide":"true",style:{"--stagger":d},children:(0,b.jsx)("iframe",{className:aE.default.figma,title:a.title,src:a.src,allowFullScreen:!0,loading:"lazy"})},`figma-${c}`):"video"===a.type?(0,b.jsx)("div",{className:aE.default.slideWrap,"data-cs-slide":"true",style:{"--stagger":d},children:(0,b.jsx)("video",{src:a.src,className:aE.default.slideMedia,autoPlay:!0,loop:!0,muted:!0,playsInline:!0,preload:"none"})},`video-${c}`):(0,b.jsx)("div",{className:aE.default.slideWrap,"data-cs-slide":"true",style:{"--stagger":d},children:(0,b.jsx)("img",{src:a.src,alt:a.alt,className:aE.default.slideMedia,loading:c<3?"eager":"lazy",decoding:"async",draggable:!1})},a.src)})}),(0,b.jsxs)("footer",{className:aE.default.footer,children:[(0,b.jsx)("div",{className:aE.default.footerLine}),(0,b.jsxs)("button",{type:"button",className:aE.default.backBtn,onClick:e,children:[(0,b.jsx)("span",{className:aE.default.backLabel,children:"Back to Portfolio"}),(0,b.jsx)("span",{className:aE.default.backArrow,"aria-hidden":"true",children:(0,b.jsx)("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:(0,b.jsx)("path",{d:"M14.25 9H3.75M3.75 9L8.25 4.5M3.75 9L8.25 13.5",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})})})]})]})]}),document.body)}function aG(){let a=(0,c.useRef)(null),f=(0,c.useRef)(null),g=(0,c.useRef)(null),h=(0,c.useRef)(null),i=(0,c.useRef)(null),j=(0,c.useRef)(null),k=(0,c.useRef)(null),[l,m]=(0,c.useState)(!0),[n,o]=(0,c.useState)(0),[p,q]=(0,c.useState)(0),[r,s]=(0,c.useState)(!1),[t,u]=(0,c.useState)(!1),[v,w]=(0,c.useState)(!1),[x,y]=(0,c.useState)("invite"),[z,A]=(0,c.useState)({x:160,y:140,w:720,h:405}),[B,C]=(0,c.useState)(null),D=(0,c.useRef)(0),E=(0,c.useRef)(0),F=(0,c.useRef)(0),G=(0,c.useRef)(!1),H=(0,c.useRef)(z);(0,c.useEffect)(()=>{(0,d.d)()&&m(!1)},[]),(0,c.useEffect)(()=>{s(!1)},[n]),(0,c.useEffect)(()=>{if(!r)return;let a=a=>"Escape"===a.key&&s(!1),b=a=>{a.target.closest("[data-work-info]")||s(!1)};return window.addEventListener("keydown",a),window.addEventListener("pointerdown",b),()=>{window.removeEventListener("keydown",a),window.removeEventListener("pointerdown",b)}},[r]),(0,c.useEffect)(()=>{if(!l)return;let a=f.current,b=k.current;if(!a||!b||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let c={x:0,y:0,s:.4},d={x:0,y:0,s:.4},e=0,g=!1,h=performance.now(),i=()=>{b.style.transform=`translate3d(${d.x.toFixed(2)}px, ${d.y.toFixed(2)}px, 0px) scale(${d.s.toFixed(3)})`},j=a=>{let b=Math.min(.05,(a-h)/1e3);h=a;let f=Math.hypot(c.x-d.x,c.y-d.y),k=Math.abs(c.s-d.s),l=1-Math.exp(-16*b),m=1-Math.exp(-14*b);d.x+=(c.x-d.x)*l,d.y+=(c.y-d.y)*l,d.s+=(c.s-d.s)*m,i(),e=g||f>.5||k>.01?requestAnimationFrame(j):0},m=b=>{let f,k,l,m,{x:n,y:o,hit:p}=(f=a.getBoundingClientRect(),k=b.clientX-f.left,l=b.clientY-f.top,{x:k,y:l,hit:k>=(m=H.current).x&&k<=m.x+m.w&&l>=m.y&&l<=m.y+m.h});c.x=n,c.y=o,p&&!g?(g=!0,d.x=n,d.y=o,d.s=.4,c.s=1,i(),u(!0)):!p&&g&&(g=!1,c.s=.4,u(!1)),!e&&(g||Math.abs(c.s-d.s)>.01)&&(h=performance.now(),e=requestAnimationFrame(j))},n=()=>{g=!1,c.s=.4,u(!1),e||(h=performance.now(),e=requestAnimationFrame(j))};return a.addEventListener("pointermove",m),a.addEventListener("pointerleave",n),()=>{cancelAnimationFrame(e),a.removeEventListener("pointermove",m),a.removeEventListener("pointerleave",n)}},[l]),(0,c.useEffect)(()=>{if(!l)return;let b=a.current,c=f.current,k=g.current,m=k.getContext("2d"),n=!1,p=an.c.map(a=>a.frames.map(()=>new Image)),r=!0,s=()=>{n||(n=!0,an.c.forEach((a,b)=>{a.frames.forEach((a,c)=>{let d=p[b][c];d.decoding="async",d.onload=()=>{r=!0},d.src=a})}))},t=new IntersectionObserver(([a])=>{a.isIntersecting&&(s(),t.disconnect())},{rootMargin:"1400px 0px"});t.observe(b);let u=1280,v=800,x=1,z=0,B=0,C=-1,I=-1,J=!1,K="invite",L=()=>{let a,b,d,e,f,g,i;x=Math.min(1.75,window.devicePixelRatio||1),u=c.clientWidth||window.innerWidth,v=c.clientHeight||window.innerHeight,k.width=Math.round(u*x),k.height=Math.round(v*x),r=!0,a=h.current?.offsetHeight||96,b=Math.max(88,.14*v),d=a+Math.max(96,.12*v),e=Math.max(180,v-b-d),(g=9/16*(f=Math.min(u*(u<768?.88:.56),760)))>e&&(f=16/9*(g=e)),H.current=i={x:(u-f)/2,y:b+(e-g)/2,w:f,h:g},A(i)};L(),window.addEventListener("resize",L);let M=(a,b,c,d,e)=>{if(m.fillStyle="#070910",m.fillRect(b,c,d,e),!a||!a.complete||0===a.naturalWidth)return;let f=a.naturalWidth/a.naturalHeight,g=d/e;if(.35>Math.abs(f-g)){let h=0,i=0,j=a.naturalWidth,k=a.naturalHeight;f>g?(j=a.naturalHeight*g,h=(a.naturalWidth-j)/2):(k=a.naturalWidth/g,i=(a.naturalHeight-k)/2),m.drawImage(a,h,i,j,k,b,c,d,e)}else{let g=d,h=d/f;h>e&&(h=e,g=e*f);let i=b+(d-g)/2,j=c+(e-h)/2;m.drawImage(a,0,0,a.naturalWidth,a.naturalHeight,i,j,g,h)}},N=a=>{let b=an.c.length,c=(0,d.Y)(a/.92)*b,e=Math.min(b-1,Math.floor(c)),f=e===b-1?(0,d.Y)(c-e):c-e,g=e===b-1,h=g?1:.78,i=e,j=1;if(f<=h)i=e,j=(0,d.Y)(f/h);else{let a=(0,d.Y)((f-h)/(1-h));i=e+a*a*(3-2*a),j=1}let k=Math.min(b-1,Math.max(0,Math.round(i))),l=!g&&f>h?k>e?0:1:j;return{slot:e,track:i,displayIdx:k,frameProgress:j,localProgressForRail:l}},O=performance.now(),P=a=>{let b=Math.min(.05,(a-O)/1e3);if(O=a,G.current){let{slot:a,track:c,frameProgress:d}=N(D.current),e=Math.abs(c-B);if(e>.75?B=c:B+=(c-B)*(1-Math.exp(-18*b)),!r&&e<3e-4&&5e-4>Math.abs(d-C)&&a===I){z=requestAnimationFrame(P);return}r=!1,C=d,I=a,m.setTransform(x,0,0,x,0,0),m.fillStyle="#01040b",m.fillRect(0,0,u,v);let f=H.current,g=Math.max(28,.068*u),h=f.w+g;for(let b=0;b<an.c.length;b++){let c=b-B;if(Math.abs(c)>2.2)continue;let e=Math.max(0,1-Math.abs(c)),g=.94+.06*e,i=f.w*g,j=f.h*g,k=f.x+f.w/2+c*h-i/2,l=f.y+f.h/2-j/2;m.save(),m.beginPath(),m.rect(k,l,i,j),m.clip();let n=p[b],o=0;o=b<a?n.length-1:b===a?Math.min(n.length-1,Math.floor(d*n.length)):0,M(n[o]?.complete?n[o]:n[0],k,l,i,j);let q=.64*(1-e);q>.01&&(m.fillStyle=`rgba(1, 4, 11, ${q.toFixed(3)})`,m.fillRect(k,l,i,j));let r=m.createRadialGradient(k+i/2,l+j/2,.28*i,k+i/2,l+j/2,.72*i);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,"rgba(1,4,11,0.2)"),m.fillStyle=r,m.fillRect(k,l,i,j),m.restore(),m.strokeStyle=`rgba(243, 243, 239, ${(.04+.1*e).toFixed(3)})`,m.lineWidth=1,m.strokeRect(k+.5,l+.5,i-1,j-1)}}z=requestAnimationFrame(P)};z=requestAnimationFrame(P);let Q=e.f.create({trigger:b,start:"top top",end:"bottom bottom",scrub:!0,onToggle:a=>{G.current=a.isActive||a.progress>0&&a.progress<1},onUpdate:a=>{G.current=!0;let b=a.progress;D.current=b;let{displayIdx:c,frameProgress:e,localProgressForRail:f}=N(b);c!==E.current&&(E.current=c,o(c));let g=an.c[c]?.frames.length||1,h=Math.min(g-1,Math.floor(f*g));h!==F.current&&(F.current=h,q(h));let k=b>=.93;k!==J&&(J=k,w(k));let l=k?1:(0,d.Y)(f);i.current&&(i.current.style.transform=`scaleX(${l})`),j.current&&(j.current.style.left=`${100*l}%`);let m=k?"tail":b<.025&&e<.15?"invite":"keep";m!==K&&(K=m,y(m)),r=!0}}),R=new IntersectionObserver(([a])=>{G.current=a.isIntersecting,a.isIntersecting&&(s(),r=!0)});return R.observe(b),()=>{cancelAnimationFrame(z),window.removeEventListener("resize",L),Q.kill(),R.disconnect(),t.disconnect()}},[l]);let I=an.c[n]||an.c[0],J=t&&!v?"play":x,K=a=>{let b=an.c[a];b&&C(b)},L=b=>{let c=a.current;if(!c)return;let e=c.getBoundingClientRect().top+window.scrollY,f=c.offsetHeight-window.innerHeight,g=b/an.c.length*.92+.002;(0,d.t)(e+f*g,!1)};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("section",{id:"work",ref:a,className:av.default.works,"data-nav-tone":"dark","data-immersive":l,"data-live":t&&!v,"data-scene":"selected-works",style:{"--rail-screens":String(13.6)},"aria-label":"Selected work",children:(0,b.jsxs)("div",{ref:f,className:av.default.stage,children:[(0,b.jsx)("div",{ref:h,className:av.default.clearance,"aria-hidden":"true"}),l?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("canvas",{ref:g,className:av.default.moviola,"aria-hidden":"true"}),(0,b.jsx)("div",{className:av.default.caption,"data-work-info":"true",style:{left:`${z.x}px`,top:`${Math.max(24,z.y-54)}px`,maxWidth:`${z.w}px`},children:(0,b.jsxs)("div",{className:av.default.infoControl,children:[(0,b.jsxs)("button",{type:"button",className:av.default.infoTrigger,"aria-expanded":r,"aria-label":`About ${I.title}`,onClick:()=>s(a=>!a),children:[(0,b.jsx)("span",{className:av.default.infoMark,"aria-hidden":"true",children:"i"}),(0,b.jsxs)("span",{children:[I.title," — ",I.discipline]})]}),r&&(0,b.jsx)("div",{className:av.default.infoDescription,role:"region","aria-label":`${I.title} details`,children:(0,b.jsxs)("span",{className:av.default.infoTooltipInner,children:[I.context,(0,b.jsx)("span",{style:{display:"block",marginTop:"0.45rem",opacity:.62,fontSize:"var(--type-label)",letterSpacing:"var(--tracking-label)",textTransform:"uppercase"},children:I.credit})]})})]})}),(0,b.jsxs)("div",{className:av.default.targets,children:[(0,b.jsxs)("button",{type:"button",className:`${av.default.target} ${av.default.targetActive}`,style:{left:`${z.x}px`,top:`${z.y}px`,width:`${z.w}px`,height:`${z.h}px`},"aria-label":`Open ${I.title} case study (${I.frames.length} screens)`,onFocus:()=>u(!0),onBlur:()=>u(!1),onClick:()=>K(n),children:["Open ",I.title]}),n>0&&(0,b.jsx)("button",{type:"button",className:av.default.target,style:{left:0,top:`${z.y}px`,width:`${Math.max(0,z.x-16)}px`,height:`${z.h}px`},"aria-label":`Previous project: ${an.c[n-1].title}`,onClick:()=>L(n-1),children:"Previous project"}),n<an.c.length-1&&(0,b.jsx)("button",{type:"button",className:av.default.target,style:{left:`${z.x+z.w+16}px`,top:`${z.y}px`,width:`calc(100% - ${z.x+z.w+16}px)`,height:`${z.h}px`},"aria-label":`Next project: ${an.c[n+1].title}`,onClick:()=>L(n+1),children:"Next project"})]}),(0,b.jsx)("div",{ref:k,className:av.default.csCursor,"data-visible":t&&!B,"aria-hidden":"true",children:(0,b.jsxs)("span",{className:av.default.csCursorLabel,children:["VIEW",(0,b.jsxs)("svg",{width:"11",height:"11",viewBox:"0 0 11 11",fill:"none",xmlns:"http://www.w3.org/2000/svg",className:av.default.csCursorArrow,children:[(0,b.jsx)("line",{x1:"1",y1:"10",x2:"10",y2:"1",stroke:"#000",strokeWidth:"1.6",strokeLinecap:"round"}),(0,b.jsx)("polyline",{points:"4,1 10,1 10,7",fill:"none",stroke:"#000",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]})]})}),(0,b.jsxs)("div",{className:av.default.rail,"data-beat":v?"tail":"reel",style:{left:`${z.x}px`,top:`${z.y+z.h}px`,width:`${z.w}px`},children:[(0,b.jsxs)("span",{className:av.default.railLine,children:[(0,b.jsx)("span",{ref:i,className:av.default.railFill}),(0,b.jsx)("span",{ref:j,className:av.default.railHead})]}),(0,b.jsxs)("span",{className:av.default.railClock,children:[(0,b.jsx)("span",{children:v?"End of reel":`${String(n+1).padStart(2,"0")} / ${String(an.c.length).padStart(2,"0")} \xb7 ${I.title}`}),(0,b.jsx)("span",{className:av.default.railTotal,children:v?`${String(an.c.length).padStart(2,"0")} case studies`:`${String(p+1).padStart(2,"0")} / ${String(I.frames.length).padStart(2,"0")} screens`})]})]}),(0,b.jsxs)("p",{className:av.default.cue,"data-phase":J,style:{left:`${z.x}px`,width:`${z.w}px`,top:`${z.y+z.h+54}px`},"aria-hidden":"true",children:[(0,b.jsxs)("span",{className:av.default.cueGlyph,children:[(0,b.jsx)("svg",{className:av.default.cueArrow,viewBox:"0 0 14 20",fill:"none",stroke:"currentColor",strokeWidth:"1.2",children:(0,b.jsx)("path",{d:"M7 2v14M2.5 11.5 7 16l4.5-4.5",strokeLinecap:"round",strokeLinejoin:"round"})}),(0,b.jsx)("svg",{className:av.default.cuePlay,viewBox:"0 0 14 20",fill:"currentColor",children:(0,b.jsx)("path",{d:"M3 5l9 5-9 5V5z"})})]}),(0,b.jsxs)("span",{className:av.default.cueLabel,children:[(0,b.jsxs)("span",{"data-cue-copy":"invite",children:[(0,b.jsx)("span",{className:av.default.cueMouse,children:"Scroll to explore case study"}),(0,b.jsx)("span",{className:av.default.cueTouch,children:"Swipe to explore case study"})]}),(0,b.jsxs)("span",{"data-cue-copy":"keep",children:[(0,b.jsx)("span",{className:av.default.cueMouse,children:"Keep scrolling"}),(0,b.jsx)("span",{className:av.default.cueTouch,children:"Keep swiping"})]}),(0,b.jsxs)("span",{"data-cue-copy":"play",children:["Click to view full ",I.title," case study"]}),(0,b.jsx)("span",{"data-cue-copy":"tail",children:"Design explorations"})]})]})]}):(0,b.jsx)("ul",{className:av.default.list,children:an.c.map((a,c)=>(0,b.jsx)("li",{className:av.default.listItem,children:(0,b.jsx)("button",{type:"button",className:av.default.listButton,onClick:()=>K(c),children:(0,b.jsxs)("div",{className:av.default.listDetails,children:[(0,b.jsx)("img",{src:a.cover,alt:a.title,className:av.default.listPoster,style:{objectFit:"cover"},loading:"lazy"}),(0,b.jsxs)("div",{className:av.default.listLine,children:[(0,b.jsx)("span",{className:av.default.listDiscipline,children:a.title}),(0,b.jsx)("span",{className:av.default.listTitle,children:a.discipline})]}),(0,b.jsx)("p",{className:av.default.listContext,children:a.context}),(0,b.jsx)("p",{className:av.default.listCredit,children:a.credit})]})})},a.id))})]})}),(0,b.jsx)(aF,{project:B,onClose:()=>C(null)})]})}var aH=a.i(65583);function aI({strip:a}){let[d,e]=(0,c.useState)(a.posterFrame),{open:f}=k();return(0,b.jsxs)("li",{className:aH.default.strip,"data-strip-item":"true",children:[(0,b.jsx)("button",{type:"button",className:aH.default.frameButton,style:{aspectRatio:"9 / 16"},"aria-label":`Open ${a.caption} exploration gallery (${a.frames.length} pieces)`,onPointerMove:b=>{if("touch"===b.pointerType)return;let c=b.currentTarget.getBoundingClientRect(),f=Math.floor(Math.min(.999,Math.max(0,(b.clientX-c.left)/c.width))*a.frames.length);f!==d&&e(f)},onPointerLeave:()=>{e(a.posterFrame)},onClick:b=>{var c;c=b.currentTarget,f({items:a.frames.map((b,c)=>({src:b,alt:an.W.labels[b]||`${a.caption} ${c+1}`,label:an.W.labels[b]||`${a.caption} — ${String(c+1).padStart(2,"0")}`,href:an.W.links[b]})),origin:c,caption:a.caption,context:an.W.note,index:d,cleanFrame:"interfaces"===a.id,frameRadius:"interfaces"===a.id?"6.78% / 12.14%":void 0,viewCursorRedirect:"wallpaper"===a.id||"interfaces"===a.id,autoPlayMs:3e3})},children:(0,b.jsx)("span",{className:aH.default.frameReveal,"data-strip-reveal":"true",children:(0,b.jsx)("span",{className:aH.default.frameMedia,children:(0,b.jsx)("img",{src:a.frames[d],alt:an.W.labels[a.frames[d]]||a.caption,className:aH.default.frame,style:{objectFit:"cover"},loading:"lazy"})})})}),(0,b.jsx)("div",{className:aH.default.caption,children:(0,b.jsx)("p",{className:aH.default.word,"data-strip-word":"true",children:a.caption})})]})}function aJ(){let a=(0,c.useRef)(null);return(0,c.useEffect)(()=>{if((0,d.d)())return;let b=a.current,c=h.f.matchMedia();return c.add("(min-width: 64rem)",()=>{let a=b.querySelectorAll("[data-strip-reveal]"),c=b.querySelectorAll("[data-strip-word]"),d=b.querySelector("[data-lt-head]"),e=h.f.timeline({scrollTrigger:{trigger:b,start:"top 78%",end:"top 15%",scrub:.9}});d&&e.fromTo(d,{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.5,ease:"power2.out"},0),e.fromTo(a,{clipPath:"inset(100% 0% 0% 0%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:.75,stagger:.14,ease:"power3.out"},.08),e.fromTo(c,{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.45,stagger:.12,ease:"power2.out"},.35)}),c.add("(max-width: 63.99rem)",()=>{let a=b.querySelector("[data-lt-head]");a&&h.f.fromTo(a,{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.6,ease:"power3.out",scrollTrigger:{trigger:a,start:"top 88%",once:!0}}),Array.from(b.querySelectorAll("[data-strip-item]")).forEach(a=>{let b=a.querySelector("[data-strip-reveal]"),c=a.querySelector("[data-strip-word]"),d=h.f.timeline({scrollTrigger:{trigger:a,start:"top 88%",once:!0}});b&&d.fromTo(b,{clipPath:"inset(100% 0% 0% 0%)"},{clipPath:"inset(0% 0% 0% 0%)",duration:.72,ease:"power3.out"},0),c&&d.fromTo(c,{autoAlpha:0,y:10},{autoAlpha:1,y:0,duration:.42,ease:"power2.out"},.25)})}),()=>c.revert()},[]),(0,b.jsx)("section",{id:"shorts",ref:a,className:aH.default.table,"data-nav-tone":"light","data-scene":"design-explorations","aria-label":"Design explorations",children:(0,b.jsx)("div",{className:aH.default.stage,children:(0,b.jsxs)("div",{className:aH.default.inner,children:[(0,b.jsxs)("header",{className:aH.default.head,"data-lt-head":"true",children:[(0,b.jsx)("h2",{className:aH.default.title,children:an.W.title}),(0,b.jsx)("p",{className:aH.default.note,children:an.W.note})]}),(0,b.jsx)("ul",{className:aH.default.strips,children:an.W.strips.map(a=>(0,b.jsx)(aI,{strip:a},a.id))})]})})})}var aK=a.i(48721);let aL=[{font:"'Bebas Neue', Impact, sans-serif",weight:400,italic:!1,size:70,rot:-3.2,dy:-2,poly:"2,4 97,1 99,97 1,99",y:74},{font:"Georgia, 'Times New Roman', serif",weight:900,italic:!1,size:58,rot:2.1,dy:2,poly:"1,2 98,5 96,98 3,96",y:69},{font:"'Syne', sans-serif",weight:700,italic:!1,size:54,rot:-2.4,dy:-1,poly:"4,1 99,3 95,99 0,95",y:68},{font:"'Cinzel', Georgia, serif",weight:700,italic:!1,size:56,rot:3.1,dy:2,poly:"0,5 96,0 99,96 3,99",y:69},{font:"'Figtree Variable', 'Helvetica Neue', sans-serif",weight:900,italic:!0,size:58,rot:-3.8,dy:-2,poly:"3,2 99,4 96,99 1,96",y:70},{font:"'Bebas Neue', Impact, sans-serif",weight:400,italic:!1,size:72,rot:1.9,dy:1,poly:"1,3 97,0 98,97 4,99",y:75},{font:"Georgia, 'Times New Roman', serif",weight:900,italic:!0,size:57,rot:-1.8,dy:2,poly:"4,3 98,1 97,98 0,97",y:69},{font:"'Syne', sans-serif",weight:700,italic:!1,size:56,rot:2.8,dy:-2,poly:"2,0 99,4 96,97 2,99",y:69}];function aM({text:a,idPrefix:c}){let d=a.toUpperCase().split(/\s+/),e=0;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:aK.default.srOnly,children:a}),(0,b.jsx)("span",{className:aK.default.ransomTitle,"aria-hidden":"true",children:d.map((a,d)=>(0,b.jsx)("span",{className:aK.default.ransomWord,children:a.split("").map(a=>{let d=e++,f=aL[d%aL.length],g="I"===a||"J"===a||"1"===a,h="W"===a||"M"===a,i=g?58:h?94:76,j=`ransom-${c}-${d}`,k=f.poly.split(" ").map(a=>{let[b,c]=a.split(",").map(Number);return`${(b/100*i).toFixed(1)},${(c/100*92).toFixed(1)}`}).join(" ");return(0,b.jsxs)("svg",{className:aK.default.ransomTile,viewBox:`0 0 ${i} 92`,style:{width:`${(i/92).toFixed(3)}em`,transform:`rotate(${f.rot}deg) translateY(${f.dy}px)`},children:[(0,b.jsx)("defs",{children:(0,b.jsxs)("mask",{id:j,children:[(0,b.jsx)("polygon",{points:k,fill:"#ffffff"}),(0,b.jsx)("text",{x:i/2,y:f.y,textAnchor:"middle",fill:"#000000",fontFamily:f.font,fontWeight:f.weight,fontStyle:f.italic?"italic":"normal",fontSize:f.size,children:a})]})}),(0,b.jsx)("rect",{width:i,height:"92",fill:"currentColor",mask:`url(#${j})`})]},j)})},`${a}-${d}`))})]})}function aN(){let a=(0,c.useRef)(null),e=(0,c.useRef)(null),[f,g]=(0,c.useState)("waiting"),[i,j]=(0,c.useState)(0),[l,m]=(0,c.useState)(!1),{open:n}=k();return(0,c.useEffect)(()=>{if((0,d.d)())return void m(!0);let b=a.current,c=b.querySelector("[data-shift-void]"),e=b.querySelector("[data-shift-face=to]"),f=b.querySelector("[data-otc-title]"),g=b.querySelector("[data-otc-desc]"),i=b.querySelector("[data-otc-media]"),j=document.documentElement,k=h.f.context(()=>{h.f.set(c,{autoAlpha:0}),h.f.set(e,{transformPerspective:1400,transformOrigin:"50% 50%",autoAlpha:0,rotationY:180,rotationZ:5,scale:.48,borderRadius:26});let a=h.f.timeline({defaults:{ease:"none"},scrollTrigger:{id:"personal-card",trigger:b,start:"top top",end:"bottom bottom",scrub:1.05,onUpdate:a=>{m(a.progress>.56),b.dataset.shiftBackdrop=String(a.progress>.22)}}});a.to(c,{autoAlpha:1,duration:.16,ease:"power2.inOut"},.24),a.call(()=>j.dataset.shiftImmersive="false",[],.26),a.call(()=>j.dataset.shiftImmersive="true",[],.28),a.set(e,{autoAlpha:1},.32),a.to(e,{rotationY:0,rotationZ:0,duration:.22,ease:"power2.out"},.32),a.to(e,{scale:1,borderRadius:0,duration:.18,ease:"sine.inOut"},.44),a.call(()=>j.dataset.shiftImmersive="false",[],.62),f&&a.fromTo(f,{yPercent:105},{yPercent:0,duration:.14,ease:"power3.out"},.48),i&&a.fromTo(i,{autoAlpha:0,scale:.9},{autoAlpha:1,scale:1,duration:.16,ease:"power2.out"},.46),g&&a.fromTo(g,{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:.14,ease:"power2.out"},.54),a.set({},{},1)},b);return()=>{k.revert(),j.dataset.shiftImmersive="false"}},[]),(0,c.useEffect)(()=>{if((0,d.d)())return void g("ready");let a=e.current,b=Array.from(a.querySelectorAll("[data-film-chapter]")),c=document.documentElement,f=h.f.context(()=>{let d=b.map(a=>({el:a,ground:a.querySelector("[data-film-ground]"),glow:a.querySelector("[data-film-glow]"),layout:a.querySelector("[data-film-layout]")}));d.forEach(({el:a,ground:b,glow:c,layout:d},e)=>{a.style.pointerEvents="none",h.f.set([b,c,d],{autoAlpha:0}),"wipe"===an.h.films[e].cut&&b.style.setProperty("--film-wipe","0")});let e=h.f.timeline({defaults:{ease:"none"},scrollTrigger:{id:"personal-films",trigger:a,start:"top top",end:"bottom bottom",scrub:.75,onUpdate:a=>{let b=a.progress;b<=.005?(g("waiting"),c.style.removeProperty("--personal-nav-color")):(g("ready"),b<.32?(j(0),c.style.setProperty("--personal-nav-color",an.h.films[0].theme.accent)):b<.65?(j(1),c.style.setProperty("--personal-nav-color",an.h.films[1].theme.accent)):b<.94?(j(2),c.style.setProperty("--personal-nav-color",an.h.films[2].theme.accent)):c.style.removeProperty("--personal-nav-color")),d.forEach(({el:a,layout:b})=>{let c=Number(h.f.getProperty(b,"opacity")||0);a.style.pointerEvents=c>.35?"auto":"none"})},onLeave:()=>c.style.removeProperty("--personal-nav-color"),onLeaveBack:()=>{g("waiting"),c.style.removeProperty("--personal-nav-color")}}}),f=d[0];f&&(e.fromTo(f.ground,{autoAlpha:0},{autoAlpha:1,duration:.06,ease:"power2.out"},.01),e.fromTo(f.glow,{autoAlpha:0,scale:1.4},{autoAlpha:.55,scale:1,duration:.09,ease:"power2.out"},.015),e.fromTo(f.layout,{autoAlpha:0,yPercent:6},{autoAlpha:1,yPercent:0,duration:.08,ease:"power2.out"},.025),e.to(f.layout,{autoAlpha:0,yPercent:-3,duration:.05,ease:"power2.in"},.25),e.to([f.ground,f.glow],{autoAlpha:0,duration:.055,ease:"power2.inOut"},.27));let i=d[1];i&&(e.fromTo(i.glow,{autoAlpha:0,scale:1.3},{autoAlpha:.55,scale:1,duration:.09,ease:"power2.out"},.325),e.fromTo(i.ground,{autoAlpha:0},{autoAlpha:1,duration:.08,ease:"power2.inOut"},.34),e.fromTo(i.layout,{autoAlpha:0,yPercent:4,filter:"blur(14px)"},{autoAlpha:1,yPercent:0,filter:"blur(0px)",duration:.09,ease:"power2.out"},.35),e.to(i.layout,{autoAlpha:0,yPercent:-3,duration:.05,ease:"power2.in"},.58),e.to([i.ground,i.glow],{autoAlpha:0,duration:.055,ease:"power2.inOut"},.6));let k=d[2];if(k){let a={v:0};e.set(k.ground,{autoAlpha:1},.655),e.to(a,{v:1,duration:.1,ease:"power2.inOut",onUpdate:()=>k.ground.style.setProperty("--film-wipe",a.v.toFixed(4))},.655),e.fromTo(k.glow,{autoAlpha:0},{autoAlpha:.55,duration:.09,ease:"power2.out"},.675),e.fromTo(k.layout,{autoAlpha:0,yPercent:3},{autoAlpha:1,yPercent:0,duration:.085,ease:"power2.out"},.685),e.to(k.layout,{autoAlpha:0,yPercent:-3,duration:.05,ease:"power2.in"},.9),e.to([k.ground,k.glow],{autoAlpha:0,duration:.055,ease:"power2.inOut"},.92)}e.set({},{},1)},a);return()=>{f.revert(),c.style.removeProperty("--personal-nav-color")}},[]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{id:"personal-edits",ref:a,className:ar.default.runway,"data-universe-shift":"card","data-shift-gesture":"card","data-nav-section":"personal",children:(0,b.jsxs)("div",{className:ar.default.viewport,children:[(0,b.jsx)("div",{className:ar.default.void,"data-shift-void":"true","aria-hidden":"true"}),(0,b.jsx)("div",{className:ar.default.face,"data-shift-face":"to","data-nav-tone":"light",style:{pointerEvents:l?"auto":"none"},children:(0,b.jsxs)("section",{className:aK.default.cover,"aria-label":an.h.title,"data-scene":"off-the-clock-cover",children:[(0,b.jsxs)("div",{className:aK.default.coverMedia,"data-otc-media":"true","aria-hidden":"true",children:[(0,b.jsx)("img",{src:an.h.cover,alt:"",className:aK.default.coverImage,loading:"lazy"}),(0,b.jsx)("span",{className:aK.default.coverChromatic})]}),(0,b.jsx)("h2",{className:aK.default.coverTitle,children:(0,b.jsx)("span",{className:aK.default.coverLine,children:(0,b.jsx)("span",{className:aK.default.coverLineInner,"data-otc-title":"true","data-text":an.h.title.toUpperCase(),children:an.h.title.toUpperCase()})})}),(0,b.jsxs)("div",{className:aK.default.coverDescriptionGroup,children:[(0,b.jsx)("p",{className:aK.default.coverDescription,children:(0,b.jsx)("span",{className:aK.default.coverDescriptionText,"data-otc-desc":"true","data-text":an.h.description,children:an.h.description})}),(0,b.jsx)("span",{className:aK.default.coverDescriptionEmoji,"aria-hidden":"true",children:an.h.emoji})]})]})})]})}),(0,b.jsx)("section",{id:"personal-films",ref:e,className:aK.default.films,"data-stage":"pinned","data-stage-paint":f,"data-film-fonts":"ready","data-nav-tone":"dark","data-scene":"personal-films","aria-label":"Personal projects",style:{"--film-scroll-screens":"4.82"},children:(0,b.jsx)("div",{className:aK.default.stage,children:(0,b.jsx)("ol",{className:aK.default.chapters,children:an.h.films.map((a,c)=>(0,b.jsx)("li",{className:aK.default.chapter,"data-film-chapter":a.id,"data-cut":a.cut,style:{"--film-paper":a.theme.paper,"--film-ink":a.theme.ink,"--film-accent":a.theme.accent,"--film-glow":a.theme.glow,"--film-font":a.theme.font,"--film-title-case":a.theme.titleCase,"--film-title-tracking":a.theme.tracking,"--film-title-scale":String(a.theme.scale),"--film-frame-ratio":a.ratio},children:(0,b.jsxs)("div",{className:aK.default.chapterInner,children:[(0,b.jsx)("div",{className:aK.default.chapterGround,"data-film-ground":"true","aria-hidden":"true"}),(0,b.jsx)("div",{className:aK.default.chapterGlow,"data-film-glow":"true","aria-hidden":"true"}),(0,b.jsxs)("div",{className:aK.default.chapterLayout,"data-film-layout":"true",children:[(0,b.jsxs)("div",{className:aK.default.chapterHead,children:[(0,b.jsx)("h3",{className:aK.default.chapterTitle,"data-title-style":a.titleStyle,children:a.titleImage?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:aK.default.srOnly,children:a.title}),(0,b.jsx)("img",{src:a.titleImage,alt:"","aria-hidden":"true",className:aK.default.titleImage})]}):"ransom"===a.titleStyle?(0,b.jsx)(aM,{text:a.title,idPrefix:a.id}):a.title}),(0,b.jsx)("p",{className:aK.default.chapterKicker,children:a.kicker})]}),(0,b.jsxs)("button",{type:"button",className:aK.default.chapterFrame,"data-active":i===c,style:{aspectRatio:a.ratio},"aria-label":`Inspect ${a.title}`,onClick:b=>{var c;c=b.currentTarget,n({items:[{src:a.media,alt:a.title,label:a.title,href:a.href}],origin:c,caption:a.title,context:a.kicker,href:a.href,viewCursorRedirect:!0,studioStage:"aston-martin-3d"===a.id})},children:[(0,b.jsx)("img",{src:a.media,alt:a.title,className:aK.default.chapterVideo,loading:"lazy"}),(0,b.jsx)("span",{className:aK.default.chapterPlay,"aria-hidden":"true",children:(0,b.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",children:(0,b.jsx)("path",{d:"M7 17L17 7M9 7h8v8",strokeLinecap:"round",strokeLinejoin:"round"})})})]})]})]})},a.id))})})})]})}var aO=a.i(70177);function aP({onClose:a}){let[e,g]=(0,c.useState)("All"),[h,i]=(0,c.useState)(!1),j=(0,c.useRef)(null),k=(0,c.useRef)(null);(0,c.useEffect)(()=>{(0,d.j)(),document.documentElement.style.overflow="hidden";let b=b=>{"Escape"===b.key&&(b.preventDefault(),a())};return window.addEventListener("keydown",b),()=>{window.removeEventListener("keydown",b),document.documentElement.style.overflow="",(0,d.p)()}},[a]),(0,c.useEffect)(()=>{if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let a=k.current,b=j.current;if(!a||!b)return;let c={x:-200,y:-200,s:.4},d={x:-200,y:-200,s:.4},e=0,f=!1,g=performance.now(),h=a=>{let i=Math.min(.05,(a-g)/1e3);g=a;let j=1-Math.exp(-16*i),k=1-Math.exp(-14*i);d.x+=(c.x-d.x)*j,d.y+=(c.y-d.y)*j,d.s+=(c.s-d.s)*k,b.style.transform=`translate3d(${d.x.toFixed(1)}px, ${d.y.toFixed(1)}px, 0) scale(${d.s.toFixed(3)})`,e=f||Math.hypot(c.x-d.x,c.y-d.y)>.5||Math.abs(c.s-d.s)>.01?requestAnimationFrame(h):0},l=a=>{let b=a.target instanceof HTMLElement&&!!a.target.closest("[data-archive-plate]");c.x=a.clientX,c.y=a.clientY,b?(f||(d.x=c.x,d.y=c.y,d.s=.4,f=!0,i(!0)),c.s=1):f&&(f=!1,c.s=.4,i(!1)),e||(g=performance.now(),e=requestAnimationFrame(h))},m=()=>{f=!1,c.s=.4,i(!1),e||(g=performance.now(),e=requestAnimationFrame(h))};return a.addEventListener("pointermove",l),a.addEventListener("pointerleave",m),()=>{cancelAnimationFrame(e),a.removeEventListener("pointermove",l),a.removeEventListener("pointerleave",m)}},[e]);let l=(0,c.useMemo)(()=>"All"===e?an.E.projects:an.E.projects.filter(a=>a.category===e),[e]);return(0,f.createPortal)((0,b.jsxs)("div",{className:aO.default.overlay,role:"dialog","aria-modal":"true","aria-label":"Explore More — Archive","data-lenis-prevent":!0,children:[(0,b.jsx)("div",{ref:j,className:aO.default.viewCursor,"data-visible":h,"aria-hidden":"true",children:(0,b.jsxs)("span",{className:aO.default.viewCursorLabel,children:["VIEW",(0,b.jsxs)("svg",{width:"11",height:"11",viewBox:"0 0 11 11",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,b.jsx)("line",{x1:"1",y1:"10",x2:"10",y2:"1",stroke:"#000",strokeWidth:"1.6",strokeLinecap:"round"}),(0,b.jsx)("polyline",{points:"4,1 10,1 10,7",fill:"none",stroke:"#000",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round"})]})]})}),(0,b.jsxs)("button",{type:"button",className:aO.default.closeBtn,onClick:a,"aria-label":"Close Explore More",children:[(0,b.jsx)("span",{}),(0,b.jsx)("span",{})]}),(0,b.jsxs)("div",{className:aO.default.overlayInner,children:[(0,b.jsxs)("header",{className:aO.default.archiveHead,children:[(0,b.jsx)("h2",{className:aO.default.archiveTitle,children:"Explore More"}),(0,b.jsx)("nav",{className:aO.default.filters,role:"tablist","aria-label":"Filter projects",children:an.E.categories.map(a=>(0,b.jsx)("button",{type:"button",role:"tab","aria-selected":e===a,"data-active":e===a?"true":void 0,className:aO.default.filterTab,onClick:()=>g(a),children:a},a))})]}),(0,b.jsx)("div",{ref:k,className:aO.default.grid,children:l.map((a,c)=>(0,b.jsxs)("a",{href:a.href,target:"_blank",rel:"noopener noreferrer",className:aO.default.item,style:{animationDelay:`${Math.min(36*c,260)}ms`},children:[(0,b.jsx)("div",{className:aO.default.itemMediaWrap,"data-archive-plate":"true","data-studio":a.studio?"true":void 0,children:(0,b.jsx)("img",{src:a.src,alt:a.title,className:aO.default.itemMedia,loading:"lazy"})}),(0,b.jsxs)("div",{className:aO.default.itemMeta,children:[(0,b.jsx)("h3",{className:aO.default.itemTitle,children:a.title}),(0,b.jsx)("span",{className:aO.default.itemLabel,children:a.label})]})]},a.id))},e),(0,b.jsx)("footer",{className:aO.default.archiveFooter,children:(0,b.jsxs)("button",{type:"button",className:aO.default.cta,onClick:a,children:[(0,b.jsx)("span",{"aria-hidden":"true",children:"←"}),(0,b.jsx)("span",{children:"Back to Portfolio"})]})})]})]}),document.body)}function aQ(){let a=(0,c.useRef)(null),e=(0,c.useRef)([]),[f,g]=(0,c.useState)(0),[h,i]=(0,c.useState)(""),[j,k]=(0,c.useState)(!1),l=(0,c.useCallback)(()=>k(!0),[]);(0,c.useEffect)(()=>{if(null===f)return void i("");let a=an.E.projects[f]?.title??"";if((0,d.d)())return void i(a);i("");let b=0,c=Math.max(22,Math.min(36,Math.round(520/Math.max(1,a.length)))),e=window.setInterval(()=>{b+=1,i(a.slice(0,b)),b>=a.length&&window.clearInterval(e)},c);return()=>window.clearInterval(e)},[f]),(0,c.useEffect)(()=>{let b=a.current;if(!b)return;let c=an.E.projects.length,f=2*Math.PI/c,h=2*Math.PI,i=(0,d.d)(),j=0,k=0,l=!1,m=0,n=0,o=!1,p=0,q=0,r=0,s=0,t=performance.now(),u=()=>{let a=b.clientWidth||window.innerWidth||1200,d=a<640,i=(e.current[0]?.offsetWidth||(d?Math.min(250,Math.max(205,.6*a)):280))*(d?1.09:1.17)/Math.sin(f),k=d?16:24,l=d?1.38:1.44,m=0,n=1/0,o=new Float64Array(c);for(let a=0;a<c;a++){let b=(j+a*f)%h;b>Math.PI&&(b-=h),b<-Math.PI&&(b+=h),o[a]=b;let c=Math.abs(b);c<n&&(n=c,m=a)}let q=n<=.36*f?m:null;q!==r&&(r=q,g(q));for(let a=0;a<c;a++){let b=e.current[a];if(!b)continue;let c=o[a],g=Math.abs(c);if(g>l){b.style.opacity="0",b.style.visibility="hidden",b.style.pointerEvents="none",b.style.setProperty("--focus","0"),b.dataset.front="false";continue}let h=Math.sin(c),j=Math.cos(c),m=g/l,n=Math.max(0,1-g/(.65*f)),r=n*n*(3-2*n),s=q===a,t=h*i,u=(j-1)*i*(d?.78:.88)+20*r,v=(1-j)*k+(1-j)*p*4,w=180*c/Math.PI*.82,x=(1-m*(d?.2:.24))*(1+.042*r),y=Math.max(0,1-Math.pow(m,2.35));b.style.visibility="visible",b.style.transform=`translate3d(${t.toFixed(1)}px, ${v.toFixed(1)}px, ${u.toFixed(1)}px) rotateY(${w.toFixed(2)}deg) scale(${x.toFixed(3)})`,b.style.opacity=y.toFixed(3),b.style.zIndex=String(Math.round((1-m)*100+20*r)),b.style.pointerEvents=m<.72?"auto":"none",b.style.setProperty("--focus",r.toFixed(3)),b.dataset.front=s?"true":"false"}},v=!1,w=new IntersectionObserver(([a])=>{(v=a.isIntersecting)&&(t=performance.now())},{rootMargin:"220px 0px"});w.observe(b);let x=a=>{if(v){let b=Math.min(.05,(a-t)/1e3);t=a,!l&&(j+=(-(i?0:o?.03:.135)+k)*b,.001>Math.abs(k*=Math.pow(.06,b))&&(k=0)),p+=(q-p)*(1-Math.exp(-8*b)),u()}s=requestAnimationFrame(x)},y=a=>{a.isPrimary&&0===a.button&&(l=!0,m=0,n=a.clientX,k=0)},z=a=>{let b=Math.abs(a.deltaX)>Math.abs(a.deltaY);if(!b&&!a.shiftKey)return;a.preventDefault();let c=-(.0022*(b?a.deltaX:a.deltaY));j+=c,k=14*c},A=a=>{if(!v)return;if("mouse"===a.pointerType){let c=b.getBoundingClientRect();q=2.2*(((a.clientY-c.top)/c.height-.5)*2)}if(!l)return;let c=a.clientX-n;n=a.clientX,m+=Math.abs(c);let d=c*(640>(b.clientWidth||1200)?.0036:.0024);j+=d,k=20*d},B=()=>{l=!1},C=a=>{"mouse"===a.pointerType&&(o=!0)},D=()=>{o=!1,l=!1,q=0},E=a=>{m>8&&(a.preventDefault(),a.stopPropagation(),m=0)};return u(),s=requestAnimationFrame(x),b.addEventListener("pointerdown",y),b.addEventListener("wheel",z,{passive:!1}),window.addEventListener("pointermove",A,{passive:!0}),window.addEventListener("pointerup",B,{passive:!0}),window.addEventListener("pointercancel",B,{passive:!0}),b.addEventListener("pointerenter",C),b.addEventListener("pointerleave",D),b.addEventListener("click",E,!0),window.addEventListener("resize",u,{passive:!0}),()=>{cancelAnimationFrame(s),w.disconnect(),b.removeEventListener("pointerdown",y),b.removeEventListener("wheel",z),window.removeEventListener("pointermove",A),window.removeEventListener("pointerup",B),window.removeEventListener("pointercancel",B),b.removeEventListener("pointerenter",C),b.removeEventListener("pointerleave",D),b.removeEventListener("click",E,!0),window.removeEventListener("resize",u)}},[]);let m=null!==f?an.E.projects[f]:null;return(0,b.jsxs)("section",{id:"explore-more",className:aO.default.section,"data-nav-tone":"light","data-scene":"explore-more","aria-label":"Explore More",children:[(0,b.jsx)("h2",{className:aO.default.heading,children:"Explore More"}),(0,b.jsx)("div",{ref:a,className:aO.default.ringStage,"aria-label":"Interactive 3D project ring",children:(0,b.jsx)("div",{className:aO.default.ringWorld,children:an.E.projects.map((a,c)=>(0,b.jsx)("a",{ref:a=>{e.current[c]=a},href:a.href,target:"_blank",rel:"noopener noreferrer",className:aO.default.ringCard,"data-studio":a.studio?"true":void 0,draggable:!1,"aria-label":`Open ${a.title}`,children:(0,b.jsx)("img",{src:a.src,alt:a.title,className:aO.default.ringImg,loading:"lazy",draggable:!1})},a.id))})}),(0,b.jsx)("div",{className:aO.default.activeSlot,"data-selected":m?"true":"false",children:m?(0,b.jsx)("a",{href:m.href,target:"_blank",rel:"noopener noreferrer",className:aO.default.activeMeta,"aria-label":m.title,children:(0,b.jsxs)("span",{className:aO.default.activeTitle,children:[h,(0,b.jsx)("span",{className:aO.default.typeCaret,"aria-hidden":"true"})]})}):(0,b.jsx)("span",{className:aO.default.activePlaceholder,"aria-hidden":"true"})}),(0,b.jsxs)("button",{type:"button",className:aO.default.cta,onClick:l,children:[(0,b.jsx)("span",{children:"Explore More"}),(0,b.jsx)("span",{className:aO.default.ctaArrow,"aria-hidden":"true",children:"↗"})]}),j&&(0,b.jsx)(aP,{onClose:()=>k(!1)})]})}var aR=a.i(72883);function aS({text:a}){let c=a.split(" ");return(0,b.jsx)("span",{className:aR.default.writeLine,"aria-label":a,children:c.map((a,c)=>(0,b.jsx)("span",{className:aR.default.writeWord,"aria-hidden":"true",children:Array.from(a).map((a,d)=>(0,b.jsx)("span",{className:aR.default.writeChar,"data-trust-char":"true",children:a},`${c}-${d}`))},`${a}-${c}`))})}function aT(){let a=(0,c.useRef)(null),f=(0,c.useRef)(null),g=(0,c.useRef)(null),i=(0,c.useRef)(0),[j,k]=(0,c.useState)(!1),[l,m]=(0,c.useState)(!1);(0,c.useEffect)(()=>{if((0,d.d)())return;let b=f.current,c=a.current;if(!b||!c)return;let e=b.getContext("2d");if(!e)return;let g=1280,h=800,j=1,k=!1,l=0,m=90210,n=()=>(m=1664525*m+0x3c6ef35f>>>0)/0x100000000,o=Array.from({length:340},()=>{let a=n()*Math.PI*2,b=Math.pow(n(),1.65),c=Math.cos(a)*b,d=Math.sin(a)*b*.42,e=Math.hypot(c,d/.42),f=e<.56?.72>n():.24>n();return{nx:c,ny:d,dist:e,size:.9+1.45*n(),alpha:f?.22+(1-e)*.52:.14+(1-e)*.34,speedX:(n()-.5)*.018,speedY:(n()-.5)*.014,phase:n()*Math.PI*2,twinkleSpeed:1.4+2.6*n(),isBlue:f}}),p=()=>{j=Math.min(2,window.devicePixelRatio||1),g=b.clientWidth||window.innerWidth,h=b.clientHeight||window.innerHeight,b.width=Math.round(g*j),b.height=Math.round(h*j)};p(),window.addEventListener("resize",p);let q=new IntersectionObserver(a=>{k=a[0]?.isIntersecting??!1},{threshold:.01});q.observe(c);let r=performance.now(),s=a=>{if(k){e.setTransform(j,0,0,j,0,0),e.clearRect(0,0,g,h);let b=.5*g,c=.485*h,f=i.current,k=f>.7?(0,d.Y)((f-.7)/.14):0,l=1-.22*k,m=Math.min(.44*g,560)*l,n=Math.min(.24*h,210)*l,p=1+.48*k,q=.001*a;for(let a=0;a<o.length;a++){let d=o[a],f=9*Math.sin(.55*q+d.phase)+d.speedX*Math.cos(.35*q+d.phase)*140,g=6*Math.cos(.48*q+1.3*d.phase)+d.speedY*Math.sin(.3*q+d.phase)*90,h=b+d.nx*m+f,i=c+d.ny*n+g,j=.62+.38*Math.sin(q*d.twinkleSpeed+d.phase);e.globalAlpha=Math.min(.88,d.alpha*j*p),e.fillStyle=d.isBlue?"#8295ff":"#1a1e2c",e.fillRect(h,i,d.size,d.size)}e.globalAlpha=1}l=requestAnimationFrame(s)};return l=requestAnimationFrame(s),()=>{cancelAnimationFrame(l),window.removeEventListener("resize",p),q.disconnect()}},[]),(0,c.useEffect)(()=>{if((0,d.d)()){k(!0),m(!0);return}let b=a.current,c=b.querySelector("[data-trust-stage]"),f=b.querySelector("[data-trust-top]"),j=b.querySelector("[data-trust-word]"),l=b.querySelector("[data-trust-bottom]"),n=Array.from(b.querySelectorAll("[data-trust-char]")),o=Array.from(b.querySelectorAll("[data-trust-creator]")),p=b.querySelector("[data-trust-secondary]"),q=g.current,r=h.f.context(()=>{c&&h.f.set(c,{autoAlpha:0}),n.forEach(a=>{a.style.opacity="0",a.style.transform="translate3d(0, 46%, 0)"}),o.forEach(a=>{h.f.set(a,{autoAlpha:0,y:24,scale:.94,filter:"blur(6px)"}),a.style.setProperty("--creator-reveal","0")}),p&&h.f.set(p,{autoAlpha:0}),h.f.set(q,{clipPath:"inset(100% 0% 0% 0%)"});let a=Math.max(1,n.length);e.f.create({id:"clients",trigger:b,start:"top top",end:"bottom bottom",scrub:.55,onUpdate:b=>{let e=b.progress;i.current=e;let g=window.innerWidth>=1024;if(k(g?e>=.12:e>=0),c){let a=g?e<.12?0:(0,d.Y)((e-.12)/.05):(0,d.Y)(e/.035);c.style.opacity=String(a),c.style.visibility=a>.01?"visible":"hidden"}let h=g?.13:.02,r=g?.17:.22;n.forEach((b,c)=>{let f=1-Math.pow(1-(0,d.Y)((e-(h+c/a*(r-.032)))/.032),2.2);b.style.opacity=f.toFixed(4),b.style.transform=`translate3d(0, ${((1-f)*46).toFixed(2)}%, 0)`});let s=e<.5?0:(0,d.Y)((e-.5)/.08),t=1-s;if(f&&(f.style.opacity=t.toFixed(4),f.style.transform=`translate3d(0, ${(-(18*s)).toFixed(2)}%, 0)`),l&&(l.style.opacity=t.toFixed(4),l.style.transform=`translate3d(0, ${(18*s).toFixed(2)}%, 0)`),j){let a=(e<.5?0:(0,d.Y)((e-.5)/.08))*(1-(e<.72?0:(0,d.Y)((e-.72)/.09)));j.style.opacity=(1-.78*a).toFixed(4),j.style.transform=`scale(${(1-.032*a).toFixed(4)})`}if(o.forEach((a,b)=>{let c=(0,d.Y)((e-(.27+.045*b))/.08),f=e>.5?(0,d.Y)((e-.5)/.08):0,g=c*(1-f),h="right"===a.dataset.side;a.style.opacity=g.toFixed(4),a.style.visibility=g>.01?"visible":"hidden",a.style.transform=`translate3d(${((h?1:-1)*f*12).toFixed(2)}%, ${((1-c)*20).toFixed(1)}px, 0) scale(${((.95+.05*c)*(1-.08*f)).toFixed(4)})`,a.style.filter=`blur(${((1-g)*4.5).toFixed(2)}px)`,a.style.setProperty("--creator-reveal",g.toFixed(4))}),m(e>=.55&&e<.78),p){let a=(0,d.Y)((e-.55)/.055)*(e>.71?(0,d.Y)(1-(e-.71)/.055):1);p.style.opacity=a.toFixed(4),p.style.visibility=a>.01?"visible":"hidden"}let u=Math.round((1-(0,d.Y)((e-.81)/.15))*1e3)/10;q.style.clipPath=`inset(${u}% 0% 0% 0%)`}})},b);return()=>r.revert()},[]);let n=(a,c,d="g")=>(0,b.jsx)("ul",{className:aR.default.secondaryGroup,"aria-hidden":c||void 0,children:a.map((a,e)=>(0,b.jsxs)("li",{className:aR.default.secondaryCard,children:[(0,b.jsx)("div",{className:aR.default.secondaryPortrait,style:{background:"#fff",borderRadius:"4px",padding:"0.45rem",display:"grid",placeItems:"center",boxShadow:"0 4px 16px rgba(16,16,15,0.06)"},children:(0,b.jsx)("img",{src:a.logo,alt:c?"":a.name,style:{objectFit:"contain",width:"100%",height:"100%"},loading:"lazy"})}),(0,b.jsxs)("div",{children:[(0,b.jsx)("p",{className:aR.default.secondaryName,children:a.name}),(0,b.jsxs)("p",{className:aR.default.secondaryReach,children:[(0,b.jsx)("strong",{children:a.reach}),(0,b.jsx)("span",{children:a.unit})]})]})]},`${d}-${e}`))},d);return(0,b.jsx)("section",{id:"clients",ref:a,className:aR.default.trust,"data-stage":"pinned","data-entry":j?"active":"idle","data-nav-tone":"light","data-scene":"experience-trust","aria-label":"Professional experience",style:{"--trust-writing-extra-desktop":"0.5","--trust-writing-extra-compact":"0.5"},children:(0,b.jsxs)("div",{className:aR.default.stage,"data-trust-stage":"true",children:[(0,b.jsx)("div",{className:aR.default.dustField,"aria-hidden":"true",children:(0,b.jsx)("canvas",{ref:f,className:aR.default.dustCanvas,"data-trust-dust":"true"})}),(0,b.jsx)("div",{className:aR.default.statement,children:(0,b.jsxs)("h2",{className:aR.default.title,children:[(0,b.jsx)("span",{"data-trust-top":"true",children:(0,b.jsx)(aS,{text:an.g.headingContext[0]})}),(0,b.jsx)("strong",{"data-trust-word":"true",children:(0,b.jsx)(aS,{text:an.g.headingWord})}),(0,b.jsx)("span",{"data-trust-bottom":"true",children:(0,b.jsx)(aS,{text:an.g.headingContext[1]})})]})}),(0,b.jsx)("ul",{className:aR.default.creators,children:an.g.primary.map((a,c)=>(0,b.jsxs)("li",{className:aR.default.creator,"data-side":1===c||3===c?"right":"left","data-trust-creator":"true",children:[(0,b.jsx)("div",{className:aR.default.creatorPortrait,style:{background:"#ffffff",borderRadius:"4px",padding:"0.55rem",display:"grid",placeItems:"center",boxShadow:"0 8px 22px rgba(16,16,15,0.07)"},children:(0,b.jsx)("img",{src:a.logo,alt:a.company,style:{objectFit:"contain",width:"100%",height:"100%"},loading:"lazy"})}),(0,b.jsxs)("div",{className:aR.default.creatorIdentity,children:[(0,b.jsx)("p",{className:aR.default.creatorName,children:a.company}),(0,b.jsxs)("p",{className:aR.default.creatorProof,children:[(0,b.jsx)("span",{className:aR.default.creatorCount,children:a.year}),(0,b.jsxs)("span",{className:aR.default.creatorUnit,children:[a.role," · ",a.type]})]})]})]},a.company))}),(0,b.jsxs)("aside",{className:aR.default.secondary,"data-trust-secondary":"true","data-active":l,"aria-label":"Companies and work experience",children:[(0,b.jsx)("div",{className:aR.default.secondaryRail,"data-side":"left","data-direction":"down",children:(0,b.jsxs)("div",{className:aR.default.secondaryTrack,children:[n(an.g.secondaryLeft,!1,"l0"),n(an.g.secondaryLeft,!0,"l1"),n(an.g.secondaryLeft,!0,"l2")]})}),(0,b.jsx)("div",{className:aR.default.secondaryRail,"data-side":"right","data-direction":"up",children:(0,b.jsxs)("div",{className:aR.default.secondaryTrack,children:[n(an.g.secondaryRight,!1,"r0"),n(an.g.secondaryRight,!0,"r1"),n(an.g.secondaryRight,!0,"r2")]})})]}),(0,b.jsx)("div",{ref:g,className:aR.default.contactCurtain,"aria-hidden":"true"})]})})}var aU=a.i(25899);let aV=" .,:;'-_~!/\\|(){}[]<>+*oxvYtfnLCJ7?%&@#",aW=" .:-=+*#%@",aX=aV+aW+"^VIilj",aY=aX.length,aZ=new Set("|!'/\\^vVYtfniIlj".split("")),a$=new Set(".,:;ox%&@#".split("")),a_=new Set(".,:;+*ox".split("")),a0=new Set(".:".split("")),a1=new Set(".,:+*ox".split("")),a2=[[.34,.22],[.66,.16],[.34,.53],[.66,.47],[.34,.84],[.66,.78]],a3=[.009,.016,.032];function a4(a){let b=a>>>0;return()=>{b|=0;let a=Math.imul((b=b+0x6d2b79f5|0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}function a5(a,b,c){return a<b?b:a>c?c:a}function a6(a,b,c){let d=a5((c-a)/(b-a),0,1);return d*d*(3-2*d)}function a7(a,b,c){return[a[0]+(b[0]-a[0])*c,a[1]+(b[1]-a[1])*c,a[2]+(b[2]-a[2])*c]}let a8=`#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`,a9=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform float uTime;
uniform float uAspect;
uniform float uHorizon;
uniform vec3 uMoon; // (x, y, radius) in scene coords x in [0, uAspect], y in [0, 1]

const vec3 SKY_INK = vec3(0.009, 0.016, 0.032);

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.03 + vec2(7.1, 3.7);
    a *= 0.5;
  }
  return v;
}

vec3 starTemp(float h) {
  if (h < 0.25) return vec3(1.0, 0.83, 0.67);
  if (h < 0.72) return vec3(0.88, 0.93, 1.0);
  return vec3(0.58, 0.75, 1.0);
}

vec3 starLayer(vec2 p, float spacing, float time, float aboveGround, bool anchors) {
  vec2 cell = floor(p / spacing);
  vec2 f = fract(p / spacing) - 0.5;
  float h = hash21(cell + (anchors ? 71.3 : 19.7));
  float clump = vnoise(p * (anchors ? 3.1 : 7.7) + vec2(4.2, 1.9));
  float thresh = anchors ? 0.84 : 0.74;
  if (h < thresh - clump * 0.09) return vec3(0.0);

  vec2 jitter = (vec2(hash21(cell + 3.1), hash21(cell + 17.9)) - 0.5) * 0.68;
  vec2 d = (f - jitter) * spacing;
  float dist = length(d);

  float seed = hash21(cell + 43.2);
  float shimmer = 0.62 + 0.38 * sin(time * (0.42 + seed * 0.82) + seed * 24.0)
                       * (0.75 + 0.25 * sin(time * 1.61 + seed * 11.0));

  float coreR = anchors ? 0.0046 : 0.0026;
  float glow = exp(-dist / coreR);
  float crossSpike = 0.0;
  if (anchors && h > 0.93) {
    crossSpike = exp(-abs(d.x) / 0.0014) * exp(-abs(d.y) / 0.015)
               + exp(-abs(d.y) / 0.0014) * exp(-abs(d.x) / 0.015);
    crossSpike *= 0.52;
  }

  float lum = (glow + crossSpike) * shimmer * aboveGround * (anchors ? 1.15 : 0.72);
  return starTemp(hash21(cell + 89.1)) * lum;
}

vec3 meteorTrack(vec2 p, float time, float period, float seedOff, float aboveGround) {
  float cycle = floor(time / period);
  float localT = mod(time, period);
  float dur = 0.72 + hash21(vec2(cycle, seedOff)) * 0.70;
  if (localT > dur) return vec3(0.0);

  float prog = localT / dur;
  float env = sin(prog * 3.14159265);
  vec2 start = vec2(
    uAspect * (0.28 + hash21(vec2(cycle + 1.3, seedOff)) * 0.65),
    0.04 + hash21(vec2(cycle + 5.7, seedOff)) * 0.24
  );
  vec2 dir = normalize(vec2(-0.82 - hash21(vec2(cycle, seedOff + 3.1)) * 0.35, 0.42 + hash21(vec2(cycle, seedOff + 9.2)) * 0.28));
  vec2 head = start + dir * (prog * 0.42);
  vec2 rel = p - head;
  float along = dot(rel, -dir);
  float perp = abs(dot(rel, vec2(-dir.y, dir.x)));

  float trail = step(0.0, along) * exp(-along * 18.0) * exp(-perp * 390.0);
  float core = exp(-length(rel) * 260.0);
  vec3 col = mix(vec3(0.72, 0.86, 1.0), vec3(1.0, 0.91, 0.76), smoothstep(0.0, 0.14, along));
  return col * (trail * 0.9 + core * 1.4) * env * aboveGround;
}

void main() {
  // Scene coords: x in [0, uAspect], y in [0, 1] (0 = top, 1 = bottom)
  vec2 p = vec2(vUv.x * uAspect, 1.0 - vUv.y);
  float ground = mix(0.97, 0.43, uHorizon);
  float aboveGround = 1.0 - smoothstep(ground - 0.02, ground + 0.10, p.y);

  vec3 col = SKY_INK;

  // Subtle diagonal Milky-Way / night-cloud dust band (kept whisper-quiet against pitch-black #020408 sky)
  vec2 bandUv = vec2(p.x * 1.15 + p.y * 0.85, p.y * 1.65 - p.x * 0.55);
  float bandShape = exp(-pow((p.y - (0.32 - p.x * 0.10)) * 3.8, 2.0));
  float dust = fbm(bandUv * 2.2 + vec2(uTime * 0.008, -uTime * 0.003));
  float wisp = fbm(p * vec2(2.6, 4.2) + vec2(uTime * 0.014, 0.0));
  float dustIntensity = (bandShape * smoothstep(0.42, 0.82, dust) * 0.72 + smoothstep(0.56, 0.88, wisp) * 0.38)
                      * aboveGround * mix(0.20, 1.0, uHorizon);
  col += vec3(0.055, 0.073, 0.115) * dustIntensity * 0.62;

  // 2-layer starfield
  vec2 moonVec = p - uMoon.xy;
  float moonDist = length(moonVec);
  float outsideMoon = smoothstep(uMoon.z * 0.96, uMoon.z * 1.08, moonDist);
  col += starLayer(p, 0.046, uTime, aboveGround, false) * outsideMoon;
  col += starLayer(p, 0.135, uTime, aboveGround, true) * outsideMoon;

  // 2 asynchronous meteor streaks
  col += meteorTrack(p, uTime + 3.2, 11.3, 1.7, aboveGround) * outsideMoon;
  col += meteorTrack(p, uTime + 11.8, 18.7, 9.4, aboveGround) * outsideMoon;

  // Cratered 3D Lunar Moon + atmospheric aureole
  if (moonDist < uMoon.z) {
    vec2 m = moonVec / uMoon.z;
    float nz = sqrt(max(0.0, 1.0 - dot(m, m)));
    vec3 N = normalize(vec3(m.x, m.y, nz));

    // Highland / maria fBm albedo
    float highland = smoothstep(0.26, 0.74, fbm(m * 3.1 + vec2(11.0, 7.0)));
    float albedo = mix(0.30, 0.88, highland);

    // 7 procedural lunar craters (dark basin + subtly lit rim)
    const vec3 CRATERS[7] = vec3[7](
      vec3(-0.34, -0.18, 0.22),
      vec3( 0.24, -0.32, 0.18),
      vec3(-0.14,  0.34, 0.24),
      vec3( 0.36,  0.14, 0.16),
      vec3(-0.52,  0.16, 0.14),
      vec3( 0.04, -0.06, 0.15),
      vec3( 0.18,  0.46, 0.13)
    );
    for (int i = 0; i < 7; i++) {
      float cd = length(m - CRATERS[i].xy) / CRATERS[i].z;
      float basin = 1.0 - smoothstep(0.0, 0.85, cd);
      float rim = exp(-pow((cd - 0.95) * 5.2, 2.0));
      albedo = albedo * (1.0 - basin * 0.34) + rim * 0.12;
    }

    // Oblique sunlight from left-upper-left matching crescent highlight + faint earthshine
    vec3 L = normalize(vec3(-0.63, -0.32, 0.78));
    // Crescent directional bias emphasizing lower-left lit limb & crisp top-right lunar rim
    vec3 Lcres = normalize(vec3(-0.88, 0.18, 0.26));
    vec3 Lrim = normalize(vec3(0.42, -0.86, 0.14));
    float diffMain = max(0.0, dot(N, Lcres));
    float diffSoft = max(0.0, dot(N, L));
    float diffRim = pow(max(0.0, dot(N, Lrim)), 2.8) * smoothstep(0.35, 0.95, length(m));

    float light = 0.11 * pow(nz, 0.45) + pow(diffMain, 1.85) * 0.98 + diffSoft * 0.16 + diffRim * 0.56;
    vec3 moonPigment = mix(vec3(0.48, 0.57, 0.72), vec3(1.0, 0.97, 0.87), highland);
    // Softly calm moon when user is reading contact form (horizon ~ 0)
    float readCalm = mix(0.76, 1.0, uHorizon);
    col = mix(SKY_INK, moonPigment * albedo * light * 1.28 * readCalm, smoothstep(uMoon.z, uMoon.z * 0.96, moonDist));
  } else {
    float shell = moonDist - uMoon.z;
    float haloNoise = 0.75 + 0.25 * vnoise(p * 6.5 + vec2(uTime * 0.04, -uTime * 0.02));
    float aureole = exp(-shell * 52.0) * 0.10;
    float atmosphere = exp(-shell * 16.0) * 0.026 * haloNoise;
    vec3 auraCol = mix(vec3(0.42, 0.57, 0.90), vec3(0.70, 0.82, 1.0), exp(-shell * 28.0));
    col += auraCol * (aureole + atmosphere) * aboveGround;
  }

  // 5 Cyan Pulsing Fireflies across lower meadow when horizon rises
  float ffLit = smoothstep(0.18, 0.62, uHorizon);
  if (ffLit > 0.001) {
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      float fx = mod(uTime * (0.041 + fi * 0.0075) + fi * 0.37, uAspect + 0.16) - 0.08;
      float fy = 0.63 + fract(fi * 0.273 + 0.11) * 0.34 + sin(uTime * 0.63 + fi * 1.7) * 0.017;
      float pulse = pow(0.5 + 0.5 * sin(uTime * 1.55 + fi * 1.93), 3.0);
      float fd = length(p - vec2(fx, fy));
      float glow = exp(-fd * 115.0) * 1.15 + exp(-fd * 38.0) * 0.24;
      col += vec3(0.68, 0.95, 1.0) * glow * pulse * ffLit;
    }
  }

  fragColor = vec4(col, 1.0);
}
`,ba=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aRoot;
layout(location = 2) in vec4 aParam; // (tStem, height, depth, kind)
layout(location = 3) in vec3 aColor;
layout(location = 4) in vec3 aNormal;

uniform float uTime;
uniform float uAspect;
uniform float uLift;
uniform float uStir;
uniform float uGust;
uniform vec2 uPointer;
uniform vec2 uPointerVel;
uniform vec3 uMoon;

out vec3 vColor;
out vec3 vNormal;
out vec2 vScenePos;
out float vDepth;
out float vKind;

float windNoise(float x) {
  float i = floor(x);
  float f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(i * 127.1) * 43758.5453);
  float b = fract(sin((i + 1.0) * 127.1) * 43758.5453);
  return mix(a, b, f);
}

float windNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
  float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Exact suho.studio travelling wind front windAt(time, root)
float windAt(float time, vec2 root) {
  vec2 airUv = root * vec2(1.3, 0.74) + vec2(-time * 0.085, time * 0.022);
  float air = windNoise2(airUv);
  float calm = 0.72 + 0.46 * smoothstep(0.22, 0.78, windNoise(time * 0.058 + 11.0));
  float front = time * 0.46 - root.x * 1.58 - root.y * 0.62 + (air - 0.5) * 1.35;
  float gust = smoothstep(0.30, 0.82, windNoise(front * 0.34 + 4.0));
  float body = 0.072 + 0.062 * sin(front * 1.28);
  return calm * (gust * body + 0.017 * sin(front * 0.6 + 2.0))
       + 0.022 * sin(time * 0.071 + 1.2)
       + 0.012 * sin(time * 0.031)
       + 0.009 * (air - 0.5);
}

void main() {
  float t = aParam.x;
  float height = aParam.y;
  float depth = aParam.z;
  float kind = aParam.w;

  float lag = mix(0.05, 0.42, depth);
  float wStem = windAt(uTime - lag, aRoot) + uStir * 0.055 + uGust * 0.09;

  // Gentle, light cursor-driven directional sway + whisper-soft proximity parting
  vec2 rootLifted = vec2(aRoot.x, aRoot.y + uLift);
  vec2 crownLifted = vec2(aRoot.x, aRoot.y - height + uLift);
  vec2 midLifted = mix(rootLifted, crownLifted, 0.65);
  vec2 toCrown = crownLifted - uPointer;
  float crownDist = min(length(toCrown), length(midLifted - uPointer));
  float nearField = exp(-crownDist * 4.8);
  float closePart = exp(-crownDist * 6.8);
  float velMag = length(uPointerVel);

  // Subtle light sway following cursor direction + gentle parting
  float cursorSwayX = uPointerVel.x * nearField * 0.22 + clamp(toCrown.x, -0.25, 0.25) * closePart * 0.075;
  float cursorLiftY = uPointerVel.y * nearField * 0.07 + clamp(toCrown.y, -0.18, 0.18) * closePart * 0.025;
  float amount = wStem + cursorSwayX;

  // Quadratic stem bend + subtle arc drop + light vertical follow
  vec2 bend = vec2(
    height * amount * t * t * 1.85,
    height * amount * amount * t * t * t * 0.66 + height * cursorLiftY * t * t * 0.55
  );
  vec2 pos = aPos + bend;

  // Crown wind lag (0.32s) + light cursor nod + delicate petal flutter
  if (kind > 0.5) {
    float headWind = windAt(uTime - lag - 0.32, aRoot) + cursorSwayX * 0.42 + uGust * 0.06;
    float headAngle = clamp(headWind * 0.85, -0.38, 0.38);
    vec2 crownCenter = vec2(aRoot.x, aRoot.y - height) + bend;
    vec2 rel = pos - crownCenter;
    float ca = cos(headAngle);
    float sa = sin(headAngle);
    rel = vec2(rel.x * ca - rel.y * sa, rel.x * sa + rel.y * ca);
    if (kind < 1.5) {
      float excite = 1.0 + nearField * min(velMag * 0.85, 0.75);
      float flutter = sin(uTime * (2.6 + nearField * 1.1) + aPos.x * 26.0 + aPos.y * 19.0) * 0.006 * excite * (0.35 + depth * 0.65);
      rel += vec2(flutter, flutter * 0.45);
    }
    pos = crownCenter + rel;
  }

  // Apply scroll-driven vertical meadow lift
  pos.y += uLift;

  vColor = aColor;
  vNormal = aNormal;
  vScenePos = pos;
  vDepth = depth;
  vKind = kind;

  vec2 ndc = vec2(pos.x / uAspect * 2.0 - 1.0, 1.0 - pos.y * 2.0);
  gl_Position = vec4(ndc, 0.0, 1.0);
}
`,bb=`#version 300 es
precision highp float;

in vec3 vColor;
in vec3 vNormal;
in vec2 vScenePos;
in float vDepth;
in float vKind;

uniform vec3 uMoon;
uniform float uHorizon;

out vec4 fragColor;

const vec3 SKY_INK = vec3(0.009, 0.016, 0.032);

void main() {
  vec3 N = normalize(vNormal);
  vec3 toMoon = normalize(vec3(uMoon.xy - vScenePos, 0.55));
  float diffuse = max(0.0, dot(N, toMoon));
  float lunarRim = pow(diffuse, 3.5) * (0.42 + 0.32 * uHorizon);

  vec3 col = vColor;
  if (vKind < 0.5) {
    // Foliage: subtle moonlight + atmospheric blend into SKY_INK to avoid neon green
    col *= (0.34 + 0.62 * diffuse) + lunarRim * 0.28;
    col = mix(SKY_INK, col, mix(0.48, 0.74, vDepth));
  } else {
    // Petals & centers: velvety directional moonlight + crisp specular lunar rim
    col *= (0.24 + 0.78 * diffuse);
    col += vec3(0.75, 0.86, 1.0) * lunarRim * (vKind < 1.5 ? 0.20 : 0.08);
    // Subtle depth haze for distant meadow rows
    col = mix(SKY_INK, col, mix(0.64, 1.0, vDepth));
  }

  fragColor = vec4(col, 1.0);
}
`,bc=`#version 300 es
precision highp float;

layout(location = 0) in vec4 aSeed; // (angle, speed, size, isPollen)

uniform float uAspect;
uniform float uAge;
uniform vec2 uOrigin;

out float vAlpha;
out float vIsPollen;

void main() {
  float prog = clamp(uAge / 1.45, 0.0, 1.0);
  float ang = aSeed.x;
  float spd = aSeed.y;
  float isPollen = aSeed.w;

  // Drift outward + downwind right-upward
  vec2 vel = vec2(cos(ang) * spd, sin(ang) * spd * 0.85);
  vec2 drift = vec2(0.11 * prog * prog, -0.05 * prog + 0.04 * prog * prog);
  vec2 pos = uOrigin + vel * (1.0 - exp(-prog * 3.4)) * 0.28 + drift;

  vAlpha = (1.0 - prog) * smoothstep(0.0, 0.08, prog);
  vIsPollen = isPollen;

  vec2 ndc = vec2(pos.x / uAspect * 2.0 - 1.0, 1.0 - pos.y * 2.0);
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = aSeed.z * (1.0 - prog * 0.55);
}
`,bd=`#version 300 es
precision highp float;
in float vAlpha;
in float vIsPollen;
uniform vec3 uBurstColor;
out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float glow = smoothstep(0.5, 0.05, d);
  vec3 col = mix(uBurstColor, vec3(0.95, 0.94, 0.82), vIsPollen * 0.55);
  fragColor = vec4(col * glow * vAlpha * 1.4, glow * vAlpha);
}
`,be=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uDrawTex;
out vec4 fragColor;
void main() {
  vec4 d = texture(uDrawTex, vec2(vUv.x, 1.0 - vUv.y));
  if (d.a < 0.01) discard;
  fragColor = vec4(d.rgb * 0.58, d.a * 0.82);
}
`,bf=`#version 300 es
precision highp float;

in vec2 vUv;

layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outMeta; // R = glyphIndex/255, G = presence, B = peak, A = 1

uniform sampler2D uScene;
uniform sampler2D uShapes;     // 2 x 55 RGBA32F
uniform sampler2D uPrevMeta;   // previous frame outMeta for temporal hysteresis
uniform vec2 uGrid;            // (cols, rows)
uniform float uAspect;
uniform float uHorizon;
uniform vec3 uMoon;
uniform float uHistory;        // 0 on first frame, 1 after
uniform float uMoving;         // 0..1 scroll stir factor

const vec2 SHAPE_PTS[6] = vec2[6](
  vec2(0.34, 0.22),
  vec2(0.66, 0.16),
  vec2(0.34, 0.53),
  vec2(0.66, 0.47),
  vec2(0.34, 0.84),
  vec2(0.66, 0.78)
);

// Recursive 8x8 Bayer dither matrix
float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x * 0.5 + a.y * a.y * 0.75);
}
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

float lumaPeak(vec3 c) {
  return max(max(c.r, c.g), c.b);
}

void main() {
  vec2 cell = floor(vUv * uGrid);
  vec2 cellOriginUv = cell / uGrid;
  vec2 cellSpanUv = 1.0 / uGrid;

  // Sample 6 spatial shape points inside this cell from scene FBO (4*cols x 6*rows)
  float sVal[6];
  vec3 avgCol = vec3(0.0);
  vec3 peakCol = vec3(0.0);
  float peak = 0.0;

  for (int i = 0; i < 6; i++) {
    // Flip Y inside cell so SHAPE_PTS.y = 0 is top of glyph cell
    vec2 su = cellOriginUv + vec2(SHAPE_PTS[i].x, 1.0 - SHAPE_PTS[i].y) * cellSpanUv;
    vec3 c = texture(uScene, su).rgb;
    float p = lumaPeak(c);
    sVal[i] = p;
    avgCol += c;
    if (p > peak) {
      peak = p;
      peakCol = c;
    }
  }
  avgCol /= 6.0;

  // Cardinal 4-neighbor average for subtractive directional contrast (definition)
  vec2 centerUv = (cell + 0.5) / uGrid;
  float nL = lumaPeak(texture(uScene, centerUv - vec2(cellSpanUv.x, 0.0)).rgb);
  float nR = lumaPeak(texture(uScene, centerUv + vec2(cellSpanUv.x, 0.0)).rgb);
  float nD = lumaPeak(texture(uScene, centerUv - vec2(0.0, cellSpanUv.y)).rgb);
  float nU = lumaPeak(texture(uScene, centerUv + vec2(0.0, cellSpanUv.y)).rgb);
  float neighborAvg = (nL + nR + nD + nU) * 0.25;
  float relief = peak / max(neighborAvg, 0.012);
  float definition = clamp(pow(relief, 0.34), 0.78, 1.0);

  // Previous frame hysteresis
  vec4 prev = texelFetch(uPrevMeta, ivec2(cell), 0);
  float prevGlyph = floor(prev.r * 255.0 + 0.5);
  float prevPresent = prev.g;

  // Presence gate with temporal hysteresis
  float gate = 0.07 - 0.019 * step(0.5, prevPresent) * uHistory;
  if (peak < gate) {
    outColor = vec4(0.0, 0.0, 0.0, 1.0);
    outMeta = vec4(0.0, 0.0, peak, 1.0);
    return;
  }

  // Scene coordinates of cell center for context classification
  vec2 sceneP = vec2(centerUv.x * uAspect, 1.0 - centerUv.y);
  float ground = mix(0.97, 0.43, uHorizon);
  float moonDist = length(sceneP - uMoon.xy);
  bool moonCell = moonDist < uMoon.z;
  float moonAura = exp(-max(0.0, moonDist - uMoon.z) * 18.0);

  vec3 repCol = mix(avgCol, peakCol, 0.58);
  // Ruby hue preservation so crimson petals stay saturated even at dark folds
  float ruby = smoothstep(0.08, 0.35, repCol.r - max(repCol.g, repCol.b));
  repCol = mix(repCol, peakCol, ruby * 0.35);

  bool foliageCell = repCol.g > max(repCol.r, repCol.b) * 1.14 && repCol.g > 0.08;
  bool saturatedBloom = (repCol.r - max(repCol.g, repCol.b) > 0.10)
                     || (repCol.b - max(repCol.r, repCol.g) > 0.14);
  bool skyCell = !moonCell && sceneP.y < ground && !saturatedBloom && !foliageCell;

  // Select allowed context mask bit:
  // 1: nightBase, 2: aniso, 4: foliage, 8: moon, 16: moonAura, 32: skyDim, 64: skyBright
  int requiredMask = 1;
  if (foliageCell) {
    requiredMask = 4;
  } else if (moonCell) {
    requiredMask = 8;
  } else if (skyCell && peak > 0.52) {
    // Allow bright hand-drawn luminous writing strokes in the sky to use crisp full ASCII shapes
    requiredMask = 1;
  } else if (skyCell && moonAura > 0.18 && peak > 0.09) {
    requiredMask = 16;
  } else if (skyCell && uHorizon > 0.94 && peak < 0.15) {
    requiredMask = 2;
  } else if (skyCell) {
    requiredMask = peak < 0.24 ? 32 : 64;
  }

  // Target visual density with 8x8 Bayer ordered dither
  float dither = (bayer8(cell) - 0.47) * 0.055;
  float density = moonCell
    ? clamp(pow(peak, 0.80) * 0.96 + dither * 0.65, 0.07, 0.96)
    : clamp(mix(0.24, 0.88, pow(peak, 0.72)) * definition + dither, 0.04, 1.0);

  // Normalize 6 shape samples to [0, 1] relative to cell peak
  float normS[6];
  float invPeak = 1.0 / max(peak, 0.001);
  for (int i = 0; i < 6; i++) {
    normS[i] = clamp(sVal[i] * invPeak, 0.0, 1.0);
  }

  // Search matching glyph across the 55-glyph shape table
  int bestIdx = 1;
  float bestScore = 1e9;
  float hystMul = mix(1.0, mix(mix(0.72, 0.90, smoothstep(0.12, 0.50, peak)), 1.0, uMoving), uHistory);

  for (int g = 1; g < 55; g++) {
    vec4 s03 = texelFetch(uShapes, ivec2(0, g), 0);
    vec4 s4d = texelFetch(uShapes, ivec2(1, g), 0);
    int mask = int(s4d.w + 0.5);
    if ((mask & requiredMask) == 0) continue;

    float d0 = s03.x - normS[0];
    float d1 = s03.y - normS[1];
    float d2 = s03.z - normS[2];
    float d3 = s03.w - normS[3];
    float d4 = s4d.x - normS[4];
    float d5 = s4d.y - normS[5];
    float shapeErr = d0 * d0 + d1 * d1 + d2 * d2 + d3 * d3 + d4 * d4 + d5 * d5;
    float densErr = abs(s4d.z - density);

    float dist = shapeErr * 0.42 + densErr * densErr * 2.4;
    if (float(g) == prevGlyph && prevPresent > 0.5) {
      dist *= hystMul;
    }
    if (dist < bestScore) {
      bestScore = dist;
      bestIdx = g;
    }
  }

  outColor = vec4(repCol, 1.0);
  outMeta = vec4((float(bestIdx) + 0.5) / 255.0, 1.0, peak, 1.0);
}
`,bg=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uCellColor;
uniform sampler2D uCellMeta;
uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform float uReveal; // 0..1 over 2400ms arrival

const vec3 SKY_INK = vec3(0.009, 0.016, 0.032);
const float GLYPH_COUNT_F = 55.0;

float hashCell(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 gridPos = vUv * uGrid;
  vec2 cell = floor(gridPos);
  vec2 local = fract(gridPos);

  vec4 meta = texelFetch(uCellMeta, ivec2(cell), 0);
  if (meta.g < 0.5) {
    fragColor = vec4(SKY_INK, 1.0);
    return;
  }

  // 2400ms per-cell hash stagger arrival reveal
  float stagger = hashCell(cell) * 0.65;
  float arrival = smoothstep(stagger, stagger + 0.35, uReveal);
  if (arrival <= 0.001) {
    fragColor = vec4(SKY_INK, 1.0);
    return;
  }

  float glyphIdx = floor(meta.r * 255.0);
  vec2 atlasUv = vec2((glyphIdx + local.x) / GLYPH_COUNT_F, 1.0 - local.y);
  float ink = texture(uAtlas, atlasUv).a;

  vec3 col = texelFetch(uCellColor, ivec2(cell), 0).rgb;

  // Color lift + exact crimson & violet hue polish matching suho.studio print shader
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float passionRed = smoothstep(0.08, 0.38, col.r - max(col.g, col.b));
  float violetBloom = smoothstep(0.06, 0.32, min(col.r, col.b) - col.g);

  col = mix(vec3(luma), col, 1.22 + violetBloom * 0.24 + passionRed * 0.22);
  col *= mix(vec3(1.0), vec3(1.0, 0.26, 0.34), passionRed * 0.58);
  col *= mix(vec3(1.0), vec3(0.58, 0.52, 1.0), violetBloom * 0.35);
  // Crisp luminance response so thin monospace strokes pop cleanly over #020408 without washing out dark folds
  col = pow(max(col, vec3(0.0)), vec3(0.94)) * 1.12;

  vec3 finalCol = mix(SKY_INK, col, clamp(ink * arrival, 0.0, 1.0));
  fragColor = vec4(finalCol, 1.0);
}
`;function bh(a,b,c){let d=a.createShader(b);if(!d)throw Error("Could not create shader");if(a.shaderSource(d,c),a.compileShader(d),!a.getShaderParameter(d,a.COMPILE_STATUS)){let b=a.getShaderInfoLog(d);throw a.deleteShader(d),Error(`Shader compile error: ${b}`)}return d}function bi(a,b,c){let d=bh(a,a.VERTEX_SHADER,b),e=bh(a,a.FRAGMENT_SHADER,c),f=a.createProgram();if(!f)throw Error("Could not create program");if(a.attachShader(f,d),a.attachShader(f,e),a.linkProgram(f),a.deleteShader(d),a.deleteShader(e),!a.getProgramParameter(f,a.LINK_STATUS)){let b=a.getProgramInfoLog(f);throw a.deleteProgram(f),Error(`Program link error: ${b}`)}return f}function bj(a,b,c,d,e,f,g,h=null){let i=a.createTexture();return a.bindTexture(a.TEXTURE_2D,i),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,g),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,g),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),a.texImage2D(a.TEXTURE_2D,0,d,b,c,0,e,f,h),i}class bk{canvas;section;readingEl;cameraEl;gl;reduced;progSky;progField;progBurst;progDraw;progCells;progPrint;emptyVao;fieldVao;fieldVbo;burstVao;burstVbo;atlasTex;shapesTex;drawCanvas;drawCtx;drawTex;strokes=[];drawDirty=!1;sceneFbo=null;sceneTex=null;cellFbos=[null,null];cellColorTex=[null,null];cellMetaTex=[null,null];ping=0;hasHistory=!1;cols=182;rows=71;vw=1440;vh=900;aspect=1.6;vertexCount=0;triangleCount=0;anchors=[];visible=!1;raf=0;startMs=performance.now();arrivalStartMs=null;prevFrameMs=performance.now();prevHorizon=0;stir=0;windGust=0;pointer={x:-10,y:-10};pointerTarget={x:-10,y:-10};pointerVel={x:0,y:0};pointerActive=!1;isPointerDown=!1;isDraggingDraw=!1;downPos={x:0,y:0};lastDrawPos={x:0,y:0};dragDistPx=0;activeStrokeHue="#bfe8ff";bursts=[];io;onResizeBound;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onPointerLeaveBound;constructor(a,b,c,d,e){this.canvas=a,this.section=b,this.readingEl=c,this.cameraEl=d,this.reduced=e;let f=a.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!f)throw Error("WebGL2 unavailable");this.gl=f,this.progSky=bi(f,a8,a9),this.progField=bi(f,ba,bb),this.progBurst=bi(f,bc,bd),this.progDraw=bi(f,a8,be),this.progCells=bi(f,a8,bf),this.progPrint=bi(f,a8,bg),this.drawCanvas=document.createElement("canvas"),this.drawCanvas.width=4,this.drawCanvas.height=4,this.drawCtx=this.drawCanvas.getContext("2d"),this.drawTex=bj(f,4,4,f.RGBA8,f.RGBA,f.UNSIGNED_BYTE,f.LINEAR),this.emptyVao=f.createVertexArray();let{canvas:g,shapesData:h}=function(){let a=document.createElement("canvas");a.width=20*aY,a.height=32;let b=a.getContext("2d",{willReadFrequently:!0}),c=new Float32Array(2*aY*4);if(!b)return{canvas:a,shapesData:c};b.clearRect(0,0,a.width,a.height),b.fillStyle="#ffffff",b.font="500 27px monospace",b.textAlign="center",b.textBaseline="middle";for(let a=0;a<aY;a++){let c=aX[a];" "!==c&&b.fillText(c,20*a+10,17.28)}let d=b.getImageData(0,0,a.width,a.height).data,e=Array.from({length:aY},()=>Array(6).fill(0)),f=new Float32Array(aY),g=new Float32Array(6).fill(.001);for(let b=0;b<aY;b++){let c=20*b,h=0;for(let b=0;b<32;b++)for(let e=0;e<20;e++)h+=d[(b*a.width+(c+e)<<2)+3]/255;f[b]=h/640;for(let f=0;f<6;f++){let h=20*a2[f][0],i=32*a2[f][1],j=0,k=0;for(let b=-4;b<=4;b++)for(let e=-4;e<=4;e++){if(e*e+b*b>16)continue;let f=Math.round(h+e),g=Math.round(i+b);f<0||f>=20||g<0||g>=32||(j+=d[(g*a.width+(c+f)<<2)+3]/255,k++)}let l=k>0?j/k:0;e[b][f]=l,l>g[f]&&(g[f]=l)}}let h=.001;for(let a=0;a<aY;a++)f[a]>h&&(h=f[a]);for(let a=0;a<aY;a++){let b=aX[a],d=0;a<aV.length?(d|=1,aZ.has(b)&&(d|=4),a$.has(b)&&(d|=8),a_.has(b)&&(d|=16),a0.has(b)&&(d|=32),a1.has(b)&&(d|=64)):a<aV.length+aW.length?d|=2:d|=4;let i=(2*a+0)*4;c[i+0]=e[a][0]/g[0],c[i+1]=e[a][1]/g[1],c[i+2]=e[a][2]/g[2],c[i+3]=e[a][3]/g[3];let j=(2*a+1)*4;c[j+0]=e[a][4]/g[4],c[j+1]=e[a][5]/g[5],c[j+2]=f[a]/h,c[j+3]=d}return{canvas:a,shapesData:c}}();this.atlasTex=f.createTexture(),f.bindTexture(f.TEXTURE_2D,this.atlasTex),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),f.texImage2D(f.TEXTURE_2D,0,f.RGBA,f.RGBA,f.UNSIGNED_BYTE,g),this.shapesTex=bj(f,2,aY,f.RGBA32F,f.RGBA,f.FLOAT,f.NEAREST,h),this.fieldVao=f.createVertexArray(),this.fieldVbo=f.createBuffer();let i=new Float32Array(224),j=a4(99173);for(let a=0;a<56;a++){let b=+(a>=24);i[4*a+0]=a/56*Math.PI*2+(j()-.5)*.4,i[4*a+1]=b?.35+.95*j():.25+.65*j(),i[4*a+2]=b?4.5+4.5*j():8+6.5*j(),i[4*a+3]=b}if(this.burstVao=f.createVertexArray(),this.burstVbo=f.createBuffer(),f.bindVertexArray(this.burstVao),f.bindBuffer(f.ARRAY_BUFFER,this.burstVbo),f.bufferData(f.ARRAY_BUFFER,i,f.STATIC_DRAW),f.enableVertexAttribArray(0),f.vertexAttribPointer(0,4,f.FLOAT,!1,16,0),f.bindVertexArray(null),this.resize(),this.onResizeBound=()=>this.resize(),this.onPointerDownBound=a=>{if(!a.isPrimary||0!==a.button)return;let b=a.target;if(b&&b.closest("input, textarea, button, a, label"))return;let c=this.canvas.getBoundingClientRect();if(c.height<=0)return;"mouse"===a.pointerType&&this.prevHorizon>.12&&a.preventDefault();let d=(a.clientX-c.left)/c.height,e=(a.clientY-c.top)/c.height;this.isPointerDown=!0,this.isDraggingDraw=!1,this.dragDistPx=0,this.downPos.x=a.clientX,this.downPos.y=a.clientY,this.lastDrawPos.x=d,this.lastDrawPos.y=e,this.pointerTarget.x=d,this.pointerTarget.y=e,this.pointerActive=!0;let f=(1-this.prevHorizon)*.56-.06*this.prevHorizon,g="#d2f0ff";for(let a of this.anchors)if(Math.hypot(d-a.crownX,e-(a.crownY+f))<Math.max(1.5*a.radius,.14)){let b=Math.min(255,Math.round(255*a.color[0]+75)),c=Math.min(255,Math.round(255*a.color[1]+75)),d=Math.min(255,Math.round(255*a.color[2]+75));g=`rgb(${b},${c},${d})`;break}this.activeStrokeHue=g},this.onPointerMoveBound=a=>{let b=this.canvas.getBoundingClientRect();if(b.height<=0)return;let c=(a.clientX-b.left)/b.height,d=(a.clientY-b.top)/b.height;if(this.pointerActive||(this.pointer.x=c,this.pointer.y=d,this.pointerActive=!0),this.pointerTarget.x=c,this.pointerTarget.y=d,this.isPointerDown&&(this.dragDistPx+=Math.hypot(a.clientX-this.downPos.x,a.clientY-this.downPos.y),this.downPos.x=a.clientX,this.downPos.y=a.clientY,this.dragDistPx>=6&&(this.isDraggingDraw=!0),this.isDraggingDraw)&&Math.hypot(c-this.lastDrawPos.x,d-this.lastDrawPos.y)>=.004){let a=(performance.now()-this.startMs)/1e3;this.strokes.push({x0:this.lastDrawPos.x,y0:this.lastDrawPos.y,x1:c,y1:d,createdAt:a,hue:this.activeStrokeHue}),this.strokes.length>1400&&this.strokes.shift(),this.lastDrawPos.x=c,this.lastDrawPos.y=d,this.drawDirty=!0,this.windGust=Math.max(this.windGust,.08)}},this.onPointerUpBound=a=>{if(!this.isPointerDown)return;let b=this.isDraggingDraw;if(this.isPointerDown=!1,this.isDraggingDraw=!1,!b){let b=this.canvas.getBoundingClientRect();if(b.height>0){let c=(a.clientX-b.left)/b.height,d=(a.clientY-b.top)/b.height;this.triggerBurstAt(c,d)}}},this.onPointerLeaveBound=()=>{this.pointerTarget.x=-10,this.pointerTarget.y=-10,this.pointerActive=!1,this.isPointerDown=!1,this.isDraggingDraw=!1},window.addEventListener("resize",this.onResizeBound),this.canvas.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound,{passive:!0}),window.addEventListener("pointerup",this.onPointerUpBound,{passive:!0}),window.addEventListener("pointercancel",this.onPointerUpBound,{passive:!0}),document.addEventListener("pointerleave",this.onPointerLeaveBound),this.io=new IntersectionObserver(([a])=>{this.visible=a.isIntersecting,this.visible&&null===this.arrivalStartMs&&(this.arrivalStartMs=performance.now())},{rootMargin:"140px 0px"}),this.io.observe(this.section),this.reduced)this.arrivalStartMs=performance.now()-3e3,this.renderFrame(performance.now());else{let a=b=>{this.visible&&this.renderFrame(b),this.raf=requestAnimationFrame(a)};this.raf=requestAnimationFrame(a)}}resize(){let a=this.gl,b=Math.min(1.5,window.devicePixelRatio||1),c=Math.max(1,this.canvas.clientWidth||window.innerWidth),d=Math.max(1,this.canvas.clientHeight||window.innerHeight);this.vw=Math.round(c*b),this.vh=Math.round(d*b),this.aspect=c/d,this.canvas.width=this.vw,this.canvas.height=this.vh;let e=Math.max(6.5,Math.sqrt(c*d/20800));this.cols=Math.max(40,Math.floor(c/e)),this.rows=Math.max(24,Math.floor(d/(1.6*e))),this.canvas.dataset.cells=String(this.cols*this.rows);let f=function(a){let b=a4(0x1352639),c=[],d=[],e=(a,b,d,e,f,g,h,i,j,k,l,m)=>{c.push(a,b,d,e,f,g,h,i,j[0],j[1],j[2],k,l,m)},f=(a,b,c,d,f,g,h,i,j,k,l,m,n,o,p,q,r)=>{e(a[0],a[1],d,f,g,j,k,l,m,p[0],p[1],p[2]),e(b[0],b[1],d,f,h,j,k,l,n,q[0],q[1],q[2]),e(c[0],c[1],d,f,i,j,k,l,o,r[0],r[1],r[2])},g=(a,b,c,d,e,g,h,i,j,k)=>{let l=[a-e,b],m=[a+e,b],n=0,o=j;for(let p=1;p<=h;p++){let q=p/h,r=a+d*q*q,s=b-c*q,t=e+(g-e)*Math.pow(q,.85),u=[r-t,s],v=[r+t,s],w=a7(j,k,q),x=[-.45,-.2,.87],y=[.45,-.2,.87];f(l,m,v,a,b,n,n,q,c,i,0,o,o,w,x,y,y),f(l,v,u,a,b,n,q,q,c,i,0,o,w,w,x,y,x),l=u,m=v,n=q,o=w}},h=(a,b,c,d,e,g,h,i,j,k,l,m,n,o)=>{let p=Math.cos(h),q=Math.sin(h),r=-q,s=(c,d)=>[a+p*c+r*d,b+(q*c+p*d)*k],t=s(.04*i,0),u=s(.56*i,-(.52*j)),v=s(.56*i,.52*j),w=s(.88*i,-(.34*j)),x=s(.88*i,.34*j),y=s(i,0),z=[.45*p-r*o,.45*q-p*o,.72],A=[.45*p+r*o,.45*q+p*o,.72];f(t,u,v,c,d,1,1,1,e,g,1,l,m,m,[.15*p,.15*q,.98],z,A),f(u,w,x,c,d,1,1,1,e,g,1,m,n,n,z,z,A),f(u,x,v,c,d,1,1,1,e,g,1,m,n,m,z,A,A),f(w,y,x,c,d,1,1,1,e,g,1,n,n,n,z,[.65*p,.65*q,.68],A)},i=(a,b,c,d,e,g,h,i,j,k,l)=>{let m=[a,b],n=[0,0,1];for(let o=0;o<j;o++){let p=o/j*Math.PI*2,q=(o+1)/j*Math.PI*2;f(m,[a+Math.cos(p)*h,b+Math.sin(p)*h*i],[a+Math.cos(q)*h,b+Math.sin(q)*h*i],c,d,1,1,1,e,g,2,k,l,l,n,[.45*Math.cos(p),.45*Math.sin(p),.88],[.45*Math.cos(q),.45*Math.sin(q),.88])}},j=[.2,.76,.98],k=[.16,.46,.99],l=[.11,.29,1],m=[.09,.31,.94],n=[.18,.72,.97],o=[.9,.84,.49],p=[.95,.17,.24],q=[.74,.08,.13],r=[.58,.05,.09],s=[.05,.004,.008],t=[.851,.5,1],u=[.754,.428,1],v=[.692,.481,1],w=[.055,.155,.088],x=[.07,.265,.118],y=[.095,.33,.168],z=(a,c,e,f,g,w,x,y,z,A)=>{let B,C,D,E,F=1-.42*A,G=b()*Math.PI*2;if("blood"===z)B=p,C=q,D=a7(r,s,.62),E=s;else if("violet"===z)B=t,C=u,D=a7(v,[.1,.04,.2],.55),E=[.1,.04,.2];else{let a=a5(w,0,1),c=a<.5?a7(j,k,2*a):a7(k,l,(a-.5)*2),d=a7(m,n,b());B=a7(c,d,.35),C=a7(c,[.05,.16,.52],.42),D=a7(c,[.02,.06,.2],.74),E=a7(o,B,.45)}if(1===y){let d="blood"===z?[9,7,6,5]:[6,5,4];for(let i=0;i<d.length;i++){let j=d[i],k=x*(1-i*("blood"===z?.22:.27)),l=k*("blood"===z?.56:.48),m=G+.52*i,n=a7(D,E,.35+.16*i),o=a7(C,D,.12*i),p=a7(B,C,.08*i);for(let d=0;d<j;d++)h(a,c,e,f,g,w,m+d/j*Math.PI*2+(b()-.5)*.18,k,l,F,n,o,p,.54)}i(a,c-.04*x,e,f,g,w,x*("blood"===z?.25:.18),F,12,E,D)}else if(0===y){let d="violet"===z?14:8+Math.floor(4*b());for(let i=0;i<d;i++)h(a,c,e,f,g,w,G+i/d*Math.PI*2+(b()-.5)*.14,x*(.84+.24*b()),x*("violet"===z?.28:.3),F,D,C,B,.44);i(a,c,e,f,g,w,.2*x,F,10,E,D)}else{let d=4+Math.floor(3*b());for(let i=0;i<d;i++){let d=a+(b()-.5)*x*1.25,j=c+(b()-.35)*x*.95,k=x*(.32+.24*b()),l=4+Math.floor(3*b());for(let a=0;a<l;a++)h(d,j,e,f,g,w,G+a/l*Math.PI*2+.55*i,k,.42*k,F,D,C,B,.42)}}d.push({rootX:e,rootY:f,crownX:a,crownY:c,radius:x,color:B})},A=a>=1.15;for(let c=0;c<7;c++){let d=c/6,e=Math.round((A?3.5:2.6)+(A?42:28)*Math.pow(1-d,3.2)),f=.62+.44*d,h=Math.round(10+(1-d)*18);for(let c=0;c<h;c++){let e=(c+.85*b())/h*a,i=f+(b()-.5)*.08,j=d<.35?2:3;for(let c=0;c<j;c++){let c=(.07+.13*b())*(.65+.55*d),f=(b()-.44)*.06+.032*(d<.4&&e>.52*a),h=.0012+.0022*d,j=a7(a3,w,.45+.32*d),k=a7(a3,b()>.45?x:y,.38+(1-d)*.36);g(e+(b()-.5)*.014,i,c,f,h,3e-4,5,.92*d,j,k)}}for(let h=0;h<e;h++){let i=(h+.15+.7*b())/e*a;if(c>=3&&.22>Math.abs(i-.57*a))continue;let j=f+(b()-.5)*.065,k=(.1+.12*b())*(.72+.48*d),l=(b()-.46)*.045+.028*(i>.54*a),m=.001+.0028*d,n=c>=4?10:6,o=a7(a3,w,.42+.34*d),p=a7(a3,x,.48+.3*d);if(g(i,j,k,l,m,.32*m,n,d,o,p),c>=2&&b()>.45){let a=j-.42*k,c=i+.18*l;g(c,a,.25*k,-.025-.018*b(),1.25*m,4e-4,4,d,o,y),g(c,a,.24*k,.025+.018*b(),1.25*m,4e-4,4,d,o,y)}let q=i+l,r=j-k,s=(.021+.02*b())*(.76+.78*d),t=b();z(q,r,i,j,k,d,s,t<.36?0:t<.76?2:1,"field",c<3?.36+.3*b():.2+.25*b())}}for(let b of[{x:.085*a,y:.65,h:.12,r:.052,sp:2},{x:.175*a,y:.74,h:.15,r:.044,sp:2},{x:.34*a,y:.72,h:.16,r:.056,sp:1},{x:.855*a,y:.76,h:.17,r:.062,sp:2}])g(b.x,b.y+.14,b.h+.14,.012,.0032,.001,8,.72,w,x),z(b.x+.012,b.y,b.x,b.y+.14,b.h+.14,.72,b.r,b.sp,"field",.22);if(!A){let b=.26*a;g(b,1.08,.28,-.015,.0048,.0016,12,.88,w,x),z(b-.015,.8,b,1.08,.28,.88,.082,0,"violet",.16)}let B=a*(A?.572:.58),C=A?.805:.82,D=1.12-C;g(B,1.12,D,.008,.0062,.0024,14,.96,w,x),g(B+.002,1.12-.42*D,.095,-.048,.007,8e-4,6,.94,w,y),g(B+.004,1.12-.36*D,.088,.045,.007,8e-4,6,.94,w,y),z(B+.008,C,B,1.12,D,.98,A?.172:.152,1,"blood",.08);let E=A?26:16;for(let c=0;c<E;c++){let d=(c+.8*b())/E*a;if(!(.14>Math.abs(d-B)))g(d,1.04+.08*b(),.1+.18*b(),(b()-.45)*.045,.0038+.0022*b(),5e-4,7,.99,a7(a3,w,.65),a7(a3,x,.58))}return{vertices:new Float32Array(c),vertexCount:c.length/14,triangleCount:Math.floor(c.length/14/3),anchors:d}}(this.aspect);this.vertexCount=f.vertexCount,this.triangleCount=f.triangleCount,this.anchors=f.anchors,this.canvas.dataset.triangles=String(this.triangleCount),a.bindVertexArray(this.fieldVao),a.bindBuffer(a.ARRAY_BUFFER,this.fieldVbo),a.bufferData(a.ARRAY_BUFFER,f.vertices,a.STATIC_DRAW);a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,56,0),a.enableVertexAttribArray(1),a.vertexAttribPointer(1,2,a.FLOAT,!1,56,8),a.enableVertexAttribArray(2),a.vertexAttribPointer(2,4,a.FLOAT,!1,56,16),a.enableVertexAttribArray(3),a.vertexAttribPointer(3,3,a.FLOAT,!1,56,32),a.enableVertexAttribArray(4),a.vertexAttribPointer(4,3,a.FLOAT,!1,56,44),a.bindVertexArray(null),this.rebuildTargets()}rebuildTargets(){let a=this.gl;this.sceneFbo&&a.deleteFramebuffer(this.sceneFbo),this.sceneTex&&a.deleteTexture(this.sceneTex);for(let b=0;b<2;b++)this.cellFbos[b]&&a.deleteFramebuffer(this.cellFbos[b]),this.cellColorTex[b]&&a.deleteTexture(this.cellColorTex[b]),this.cellMetaTex[b]&&a.deleteTexture(this.cellMetaTex[b]);let b=4*this.cols,c=6*this.rows;this.sceneTex=bj(a,b,c,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,a.LINEAR),this.sceneFbo=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,this.sceneFbo),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.sceneTex,0),this.drawCanvas.width=b,this.drawCanvas.height=c,a.bindTexture(a.TEXTURE_2D,this.drawTex),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,b,c,0,a.RGBA,a.UNSIGNED_BYTE,null),this.drawDirty=this.strokes.length>0;for(let b=0;b<2;b++)this.cellColorTex[b]=bj(a,this.cols,this.rows,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,a.NEAREST),this.cellMetaTex[b]=bj(a,this.cols,this.rows,a.RGBA8,a.RGBA,a.UNSIGNED_BYTE,a.NEAREST),this.cellFbos[b]=a.createFramebuffer(),a.bindFramebuffer(a.FRAMEBUFFER,this.cellFbos[b]),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,this.cellColorTex[b],0),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT1,a.TEXTURE_2D,this.cellMetaTex[b],0),a.drawBuffers([a.COLOR_ATTACHMENT0,a.COLOR_ATTACHMENT1]);a.bindFramebuffer(a.FRAMEBUFFER,null),this.hasHistory=!1}triggerBurstAt(a,b){let c=(1-this.prevHorizon)*.56-.06*this.prevHorizon,d=null,e=.24;for(let f of this.anchors){let g=Math.hypot(a-f.crownX,b-(f.crownY+c));g<Math.max(1.4*f.radius,e)&&(e=g,d=f)}let f=(performance.now()-this.startMs)/1e3;this.windGust=1,this.bursts.push({originX:d?d.crownX:a,originY:d?d.crownY+c:b,color:d?d.color:[.28,.72,1],startTime:f}),this.bursts.length>4&&this.bursts.shift()}renderFrame(a){let b=this.gl,c=a5((a-this.prevFrameMs)/1e3,.001,.1);this.prevFrameMs=a;let d=this.reduced?0:(a-this.startMs)/1e3,e=this.canvas.getBoundingClientRect(),f=this.cameraEl?.getBoundingClientRect(),g=this.readingEl?.getBoundingClientRect(),h=0;if(f&&f.height>0)h=a6(0,1,a5((e.top+e.height-f.top)/f.height,0,1));else{let a=this.section.getBoundingClientRect(),b=Math.max(1,this.section.offsetHeight-e.height);h=a6(0,1,a5(-a.top/b,0,1))}let i=g&&e.height>0?(g.bottom-e.top)/e.height:0,j=i<=0?0:a5(i+1/this.rows,0,1);this.canvas.dataset.horizon=h.toFixed(3),this.canvas.dataset.readingBottom=a5(i,0,1).toFixed(3),this.canvas.dataset.fieldClip=j.toFixed(3);let k=Math.abs(h-this.prevHorizon)/c;this.prevHorizon=h;let l=Math.min(1,1.9*k);this.stir+=(l-this.stir)*(1-Math.exp(-6*c)),this.windGust*=Math.exp(-3.1*c);let m=1-Math.exp(-7*c),n=this.pointer.x,o=this.pointer.y;if(this.pointer.x+=(this.pointerTarget.x-this.pointer.x)*m,this.pointer.y+=(this.pointerTarget.y-this.pointer.y)*m,this.pointerActive&&n>-5&&this.pointerTarget.x>-5){let a=a5((this.pointer.x-n)/c,-1.15,1.15),b=a5((this.pointer.y-o)/c,-1.15,1.15),d=1-Math.exp(-7.5*c);this.pointerVel.x+=(a-this.pointerVel.x)*d,this.pointerVel.y+=(b-this.pointerVel.y)*d}else{let a=Math.exp(-5*c);this.pointerVel.x*=a,this.pointerVel.y*=a}let p=this.aspect*(.165+.09*h),q=.42-.205*h,r=.105+.035*h,s=(1-h)*.56-.06*h,t=4*this.cols,u=6*this.rows;if(b.bindFramebuffer(b.FRAMEBUFFER,this.sceneFbo),b.disable(b.SCISSOR_TEST),b.disable(b.BLEND),b.viewport(0,0,t,u),b.useProgram(this.progSky),b.uniform1f(b.getUniformLocation(this.progSky,"uTime"),d),b.uniform1f(b.getUniformLocation(this.progSky,"uAspect"),this.aspect),b.uniform1f(b.getUniformLocation(this.progSky,"uHorizon"),h),b.uniform3f(b.getUniformLocation(this.progSky,"uMoon"),p,q,r),b.bindVertexArray(this.emptyVao),b.drawArrays(b.TRIANGLES,0,3),h>.004&&j<.999){let a=Math.max(0,Math.floor((1-j)*u));if(a>0){if(b.enable(b.SCISSOR_TEST),b.scissor(0,0,t,a),b.useProgram(this.progField),b.uniform1f(b.getUniformLocation(this.progField,"uTime"),d),b.uniform1f(b.getUniformLocation(this.progField,"uAspect"),this.aspect),b.uniform1f(b.getUniformLocation(this.progField,"uLift"),s),b.uniform1f(b.getUniformLocation(this.progField,"uStir"),this.stir),b.uniform1f(b.getUniformLocation(this.progField,"uGust"),this.windGust),b.uniform2f(b.getUniformLocation(this.progField,"uPointer"),this.pointer.x,this.pointer.y),b.uniform2f(b.getUniformLocation(this.progField,"uPointerVel"),this.pointerVel.x,this.pointerVel.y),b.uniform3f(b.getUniformLocation(this.progField,"uMoon"),p,q,r),b.uniform1f(b.getUniformLocation(this.progField,"uHorizon"),h),b.bindVertexArray(this.fieldVao),b.drawArrays(b.TRIANGLES,0,this.vertexCount),this.bursts.length>0){b.enable(b.BLEND),b.blendFunc(b.SRC_ALPHA,b.ONE),b.useProgram(this.progBurst),b.uniform1f(b.getUniformLocation(this.progBurst,"uAspect"),this.aspect),b.bindVertexArray(this.burstVao);for(let a=this.bursts.length-1;a>=0;a--){let c=this.bursts[a],e=d-c.startTime;if(e>1.45){this.bursts.splice(a,1);continue}b.uniform1f(b.getUniformLocation(this.progBurst,"uAge"),e),b.uniform2f(b.getUniformLocation(this.progBurst,"uOrigin"),c.originX,c.originY),b.uniform3f(b.getUniformLocation(this.progBurst,"uBurstColor"),c.color[0],c.color[1],c.color[2]),b.drawArrays(b.POINTS,0,56)}b.disable(b.BLEND)}b.disable(b.SCISSOR_TEST)}}if(this.strokes.length>0&&this.drawCtx){let a=this.drawCtx;for(;this.strokes.length>0&&d-this.strokes[0].createdAt>2.2;)this.strokes.shift();if(a.clearRect(0,0,t,u),this.strokes.length>0){a.lineCap="round",a.lineJoin="round";let c=Math.max(4.5,.0125*u);for(let b=0;b<this.strokes.length;b++){let e=this.strokes[b],f=Math.max(0,d-e.createdAt),g=f>.35?a5((f-.35)/1.85,0,1):0,h=(1-g)*(1-g),i=g*g*.032,j=-g*g*.012,k=(e.x0+i)/this.aspect*t,l=(e.y0+j)*u,m=(e.x1+i)/this.aspect*t,n=(e.y1+j)*u;a.globalAlpha=.16*h,a.strokeStyle=e.hue,a.lineWidth=1.9*c,a.beginPath(),a.moveTo(k,l),a.lineTo(m,n),a.stroke(),a.globalAlpha=.52*h,a.strokeStyle="#a8d0ee",a.lineWidth=.9*c,a.beginPath(),a.moveTo(k,l),a.lineTo(m,n),a.stroke()}a.globalAlpha=1,b.activeTexture(b.TEXTURE0),b.bindTexture(b.TEXTURE_2D,this.drawTex),b.texSubImage2D(b.TEXTURE_2D,0,0,0,b.RGBA,b.UNSIGNED_BYTE,this.drawCanvas),b.enable(b.BLEND),b.blendFunc(b.SRC_ALPHA,b.ONE),b.useProgram(this.progDraw),b.uniform1i(b.getUniformLocation(this.progDraw,"uDrawTex"),0),b.bindVertexArray(this.emptyVao),b.drawArrays(b.TRIANGLES,0,3),b.disable(b.BLEND),this.drawDirty=!0}else this.drawDirty&&(this.drawDirty=!1)}let v=1-this.ping;b.bindFramebuffer(b.FRAMEBUFFER,this.cellFbos[v]),b.viewport(0,0,this.cols,this.rows),b.useProgram(this.progCells),b.activeTexture(b.TEXTURE0),b.bindTexture(b.TEXTURE_2D,this.sceneTex),b.uniform1i(b.getUniformLocation(this.progCells,"uScene"),0),b.activeTexture(b.TEXTURE1),b.bindTexture(b.TEXTURE_2D,this.shapesTex),b.uniform1i(b.getUniformLocation(this.progCells,"uShapes"),1),b.activeTexture(b.TEXTURE2),b.bindTexture(b.TEXTURE_2D,this.cellMetaTex[this.ping]),b.uniform1i(b.getUniformLocation(this.progCells,"uPrevMeta"),2),b.uniform2f(b.getUniformLocation(this.progCells,"uGrid"),this.cols,this.rows),b.uniform1f(b.getUniformLocation(this.progCells,"uAspect"),this.aspect),b.uniform1f(b.getUniformLocation(this.progCells,"uHorizon"),h),b.uniform3f(b.getUniformLocation(this.progCells,"uMoon"),p,q,r),b.uniform1f(b.getUniformLocation(this.progCells,"uHistory"),+!!this.hasHistory),b.uniform1f(b.getUniformLocation(this.progCells,"uMoving"),a5(1.4*this.stir,0,1)),b.bindVertexArray(this.emptyVao),b.drawArrays(b.TRIANGLES,0,3),this.ping=v,this.hasHistory=!0;let w=null===this.arrivalStartMs?2400:a-this.arrivalStartMs,x=this.reduced?1:a5(w/2400,0,1);b.bindFramebuffer(b.FRAMEBUFFER,null),b.viewport(0,0,this.vw,this.vh),b.useProgram(this.progPrint),b.activeTexture(b.TEXTURE0),b.bindTexture(b.TEXTURE_2D,this.cellColorTex[this.ping]),b.uniform1i(b.getUniformLocation(this.progPrint,"uCellColor"),0),b.activeTexture(b.TEXTURE1),b.bindTexture(b.TEXTURE_2D,this.cellMetaTex[this.ping]),b.uniform1i(b.getUniformLocation(this.progPrint,"uCellMeta"),1),b.activeTexture(b.TEXTURE2),b.bindTexture(b.TEXTURE_2D,this.atlasTex),b.uniform1i(b.getUniformLocation(this.progPrint,"uAtlas"),2),b.uniform2f(b.getUniformLocation(this.progPrint,"uGrid"),this.cols,this.rows),b.uniform1f(b.getUniformLocation(this.progPrint,"uReveal"),x),b.bindVertexArray(this.emptyVao),b.drawArrays(b.TRIANGLES,0,3)}dispose(){cancelAnimationFrame(this.raf),window.removeEventListener("resize",this.onResizeBound),this.canvas.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),document.removeEventListener("pointerleave",this.onPointerLeaveBound),this.io.disconnect();let a=this.gl;a.deleteProgram(this.progSky),a.deleteProgram(this.progField),a.deleteProgram(this.progBurst),a.deleteProgram(this.progDraw),a.deleteProgram(this.progCells),a.deleteProgram(this.progPrint),a.deleteVertexArray(this.emptyVao),a.deleteVertexArray(this.fieldVao),a.deleteBuffer(this.fieldVbo),a.deleteVertexArray(this.burstVao),a.deleteBuffer(this.burstVbo),a.deleteTexture(this.atlasTex),a.deleteTexture(this.shapesTex),a.deleteTexture(this.drawTex),this.sceneFbo&&a.deleteFramebuffer(this.sceneFbo),this.sceneTex&&a.deleteTexture(this.sceneTex);for(let b=0;b<2;b++)this.cellFbos[b]&&a.deleteFramebuffer(this.cellFbos[b]),this.cellColorTex[b]&&a.deleteTexture(this.cellColorTex[b]),this.cellMetaTex[b]&&a.deleteTexture(this.cellMetaTex[b])}}function bl(){let a=(0,c.useRef)(null),e=(0,c.useRef)(null),f=(0,c.useRef)(null),g=(0,c.useRef)(null),[h,i]=(0,c.useState)("ready"),[j,k]=(0,c.useState)("idle"),[l,m]=(0,c.useState)(""),[n,o]=(0,c.useState)(""),[p,q]=(0,c.useState)(""),[r,s]=(0,c.useState)(""),[t,u]=(0,c.useState)("");return(0,c.useEffect)(()=>{let b=e.current,c=a.current;if(!b||!c)return;let h=null;try{h=new bk(b,c,f.current,g.current,(0,d.d)()),i("ready")}catch{i("fallback")}return()=>{h?.dispose()}},[]),(0,b.jsxs)("section",{id:"contact",ref:a,className:aR.default.contact,"data-nav-tone":"dark","data-scene":"contact-night","aria-label":"Contact Arjun Aadhith",children:[(0,b.jsx)("figure",{className:aU.default.night,"data-renderer":h,"data-ascii-night":"true","data-motion":"wind","aria-hidden":"true",children:(0,b.jsx)("div",{className:aU.default.canvasLayers,children:(0,b.jsx)("canvas",{ref:e,className:aU.default.canvas,"data-orientation":"ineligible","data-motion":"wind","data-assembly":"complete"})})}),(0,b.jsxs)("div",{ref:f,className:aR.default.contactInner,"data-night-reading":"true",children:[(0,b.jsxs)("header",{className:aR.default.contactHeader,children:[(0,b.jsx)("p",{className:aR.default.contactEyebrow,children:an.z.eyebrow}),(0,b.jsx)("h2",{id:"contact-title",className:aR.default.contactTitle,children:an.z.titleLines.map(a=>(0,b.jsx)("span",{children:a},a))}),(0,b.jsx)("p",{className:aR.default.contactLead,children:an.z.lead})]}),(0,b.jsxs)("div",{className:aR.default.contactConversation,children:[(0,b.jsxs)("form",{className:aR.default.contactForm,"data-state":j,onSubmit:async a=>{if(a.preventDefault(),!t){if(!n.trim()||!p.trim()||!r.trim()){k("error"),m("Please fill out your name, email, and project details.");return}k("sending"),m("Sending your note...");try{let a=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:n.trim(),email:p.trim(),project:r.trim()})}),b=await a.json();if(!a.ok)throw Error(b?.error||"Could not send right now.");k("sent"),m(b.message||`Thanks, ${n.trim()} — your message is received.`),o(""),q(""),s("")}catch(a){k("error"),m(a instanceof Error?`${a.message} You can also email ${an.M.email} directly.`:`Could not send right now. Email ${an.M.email} directly.`)}}},noValidate:!0,children:[(0,b.jsx)("div",{className:aR.default.honeypot,"aria-hidden":"true",children:(0,b.jsxs)("label",{children:["Website",(0,b.jsx)("input",{type:"text",name:"website",tabIndex:-1,autoComplete:"off",value:t,onChange:a=>u(a.target.value)})]})}),(0,b.jsxs)("label",{className:aR.default.contactField,children:[(0,b.jsx)("span",{className:aR.default.fieldMeta,children:"Name"}),(0,b.jsx)("input",{type:"text",name:"name",placeholder:"Your name",autoComplete:"name",required:!0,value:n,onChange:a=>o(a.target.value)})]}),(0,b.jsxs)("label",{className:aR.default.contactField,children:[(0,b.jsx)("span",{className:aR.default.fieldMeta,children:"Email"}),(0,b.jsx)("input",{type:"email",name:"email",placeholder:"the one you actually check",autoComplete:"email",required:!0,value:p,onChange:a=>q(a.target.value)})]}),(0,b.jsxs)("label",{className:aR.default.contactField,children:[(0,b.jsx)("span",{className:aR.default.fieldMeta,children:"The Project"}),(0,b.jsx)("textarea",{name:"project",rows:2,placeholder:"Role, project brief, timeline, and what it should feel like",required:!0,value:r,onChange:a=>s(a.target.value)})]}),(0,b.jsxs)("button",{type:"submit",className:aR.default.contactSubmit,disabled:"sending"===j,children:[(0,b.jsx)("span",{className:aR.default.submitLabel,children:"sending"===j?"Sending...":"Send it over"}),(0,b.jsx)("span",{className:aR.default.submitMark,"aria-hidden":"true",children:(0,b.jsx)("span",{className:aR.default.submitArrow,children:"↗"})})]}),(0,b.jsxs)("p",{className:aR.default.captchaDisclosure,children:["Prefer direct email? Write to"," ",(0,b.jsx)("a",{href:`mailto:${an.M.email}`,style:{textDecoration:"underline"},children:an.M.email})," ","· ",an.M.location,"."]}),(0,b.jsx)("span",{className:aR.default.briefStatus,role:"status","aria-live":"polite",children:l})]}),(0,b.jsx)("ul",{className:aR.default.socialLinks,"aria-label":"Where to find Arjun Aadhith",children:an.M.socials.map(a=>(0,b.jsx)("li",{children:(0,b.jsx)("a",{href:a.href,target:"_blank",rel:"noreferrer",children:(0,b.jsx)("span",{className:aR.default.socialWord,children:a.label})})},a.label))})]})]}),(0,b.jsxs)("footer",{ref:g,className:aR.default.meadow,"data-night-camera":"true","aria-label":"Footer",children:[(0,b.jsxs)("div",{style:{position:"absolute",left:"var(--page-gutter)",right:"var(--page-gutter)",bottom:"calc(clamp(1.25rem, 3.2vh, 2.75rem) + env(safe-area-inset-bottom, 0px))",display:"flex",justifyContent:"space-between",alignItems:"center",gap:"0.45rem 1rem",flexWrap:"wrap",fontSize:"var(--type-label)",letterSpacing:"var(--tracking-label)",textTransform:"uppercase",color:"rgba(235, 235, 235, 0.72)",textShadow:"0 1px 10px rgba(2, 4, 8, 0.92)",pointerEvents:"auto"},children:[(0,b.jsx)("span",{children:"ARJUN AADHITH — CREATIVE DESIGNER"}),(0,b.jsx)("span",{children:"CHENNAI, INDIA · © 2026"})]}),(0,b.jsx)("div",{className:aR.default.navigationExitMarker,"data-navigation-exit-marker":"true","aria-hidden":"true"})]})]})}a.s(["default",0,function(){let[a,f]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{let a=(0,d.O)(),b=0,c=()=>{window.clearTimeout(b),b=window.setTimeout(()=>{a?.resize(),e.f.refresh()},180)};return window.addEventListener("resize",c,{passive:!0}),()=>{window.clearTimeout(b),window.removeEventListener("resize",c),a?.resize()}},[]),(0,b.jsxs)(l,{children:[(0,b.jsx)("div",{id:"top"}),(0,b.jsx)(s,{active:a}),(0,b.jsxs)("main",{id:"main-content",children:[(0,b.jsx)(u,{active:a}),(0,b.jsx)(ap,{onActive:f}),(0,b.jsx)(aD,{}),(0,b.jsx)(aG,{}),(0,b.jsx)(aJ,{}),(0,b.jsx)(aN,{}),(0,b.jsx)(aQ,{}),(0,b.jsx)(aT,{}),(0,b.jsx)(bl,{})]})]})}],26476)},95784,a=>{a.v({backArrow:"H6lmiW_backArrow",backBtn:"H6lmiW_backBtn",backLabel:"H6lmiW_backLabel",closeFloat:"H6lmiW_closeFloat",figma:"H6lmiW_figma",figmaWrap:"H6lmiW_figmaWrap",footer:"H6lmiW_footer",footerLine:"H6lmiW_footerLine",page:"H6lmiW_page",slideMedia:"H6lmiW_slideMedia",slideWrap:"H6lmiW_slideWrap",stack:"H6lmiW_stack"})},9661,a=>{a.v({actions:"s-tCFa_actions",backdrop:"s-tCFa_backdrop",bar:"s-tCFa_bar",caption:"s-tCFa_caption",close:"s-tCFa_close",closeLines:"s-tCFa_closeLines",context:"s-tCFa_context",count:"s-tCFa_count",ctaPrompt:"s-tCFa_ctaPrompt",dialog:"s-tCFa_dialog",frame:"s-tCFa_frame","lightbox-media-enter":"s-tCFa_lightbox-media-enter","lightbox-slide-next":"s-tCFa_lightbox-slide-next","lightbox-slide-prev":"s-tCFa_lightbox-slide-prev",link:"s-tCFa_link",media:"s-tCFa_media",mediaLink:"s-tCFa_mediaLink",meta:"s-tCFa_meta",nav:"s-tCFa_nav",navGlyph:"s-tCFa_navGlyph",navSvg:"s-tCFa_navSvg",navSvgPrimary:"s-tCFa_navSvgPrimary",navSvgSecondary:"s-tCFa_navSvgSecondary",next:"s-tCFa_next",prev:"s-tCFa_prev",stage:"s-tCFa_stage",viewCursor:"s-tCFa_viewCursor",viewCursorArrow:"s-tCFa_viewCursorArrow",viewCursorLabel:"s-tCFa_viewCursorLabel"})},33563,a=>{a.v({chip:"o0w5cW_chip",chipFeature:"o0w5cW_chipFeature",chipLabel:"o0w5cW_chipLabel",chipMedia:"o0w5cW_chipMedia",chipPlay:"o0w5cW_chipPlay",chipStatic:"o0w5cW_chipStatic",chipWrap:"o0w5cW_chipWrap",chipWrapInline:"o0w5cW_chipWrapInline",ctaRow:"o0w5cW_ctaRow",inner:"o0w5cW_inner",lead:"o0w5cW_lead",moreCta:"o0w5cW_moreCta",moreCtaArrow:"o0w5cW_moreCtaArrow",moreCtaText:"o0w5cW_moreCtaText",paragraph:"o0w5cW_paragraph",reel:"o0w5cW_reel",word:"o0w5cW_word",wordInner:"o0w5cW_wordInner"})},25899,a=>{a.v({canvas:"_5MtovG_canvas",canvasLayers:"_5MtovG_canvasLayers",description:"_5MtovG_description",motionButton:"_5MtovG_motionButton",motionControl:"_5MtovG_motionControl",motionControlEnter:"_5MtovG_motionControlEnter",motionCopy:"_5MtovG_motionCopy",motionCopyActive:"_5MtovG_motionCopyActive",motionStatusEnter:"_5MtovG_motionStatusEnter",night:"_5MtovG_night",still:"_5MtovG_still",visuallyHidden:"_5MtovG_visuallyHidden"})},72883,a=>{a.v({briefStatus:"nYNlra_briefStatus",captchaDisclosure:"nYNlra_captchaDisclosure",contact:"nYNlra_contact",contactConversation:"nYNlra_contactConversation",contactCurtain:"nYNlra_contactCurtain",contactEyebrow:"nYNlra_contactEyebrow",contactField:"nYNlra_contactField",contactForm:"nYNlra_contactForm",contactHeader:"nYNlra_contactHeader",contactInner:"nYNlra_contactInner",contactLead:"nYNlra_contactLead",contactSubmit:"nYNlra_contactSubmit",contactTitle:"nYNlra_contactTitle",creator:"nYNlra_creator",creatorCount:"nYNlra_creatorCount",creatorIdentity:"nYNlra_creatorIdentity",creatorName:"nYNlra_creatorName",creatorPortrait:"nYNlra_creatorPortrait",creatorProof:"nYNlra_creatorProof",creatorUnit:"nYNlra_creatorUnit",creators:"nYNlra_creators",dustCanvas:"nYNlra_dustCanvas",dustField:"nYNlra_dustField",fieldMeta:"nYNlra_fieldMeta",honeypot:"nYNlra_honeypot",meadow:"nYNlra_meadow",navigationExitMarker:"nYNlra_navigationExitMarker",secondary:"nYNlra_secondary","secondary-rail-down":"nYNlra_secondary-rail-down","secondary-rail-inline-left":"nYNlra_secondary-rail-inline-left","secondary-rail-inline-right":"nYNlra_secondary-rail-inline-right","secondary-rail-up":"nYNlra_secondary-rail-up",secondaryCard:"nYNlra_secondaryCard",secondaryGroup:"nYNlra_secondaryGroup",secondaryName:"nYNlra_secondaryName",secondaryPortrait:"nYNlra_secondaryPortrait",secondaryRail:"nYNlra_secondaryRail",secondaryReach:"nYNlra_secondaryReach",secondaryTrack:"nYNlra_secondaryTrack",socialLinks:"nYNlra_socialLinks",socialWord:"nYNlra_socialWord",stage:"nYNlra_stage",statement:"nYNlra_statement",submitArrow:"nYNlra_submitArrow",submitLabel:"nYNlra_submitLabel",submitMark:"nYNlra_submitMark",title:"nYNlra_title",trust:"nYNlra_trust",visuallyHidden:"nYNlra_visuallyHidden",writeChar:"nYNlra_writeChar",writeLine:"nYNlra_writeLine",writeWord:"nYNlra_writeWord"})},48721,a=>{a.v({"atmosphere-noise-shift":"Z2q6aa_atmosphere-noise-shift",chapter:"Z2q6aa_chapter",chapterFrame:"Z2q6aa_chapterFrame",chapterGlow:"Z2q6aa_chapterGlow",chapterGround:"Z2q6aa_chapterGround",chapterHead:"Z2q6aa_chapterHead",chapterInner:"Z2q6aa_chapterInner",chapterKicker:"Z2q6aa_chapterKicker",chapterLayout:"Z2q6aa_chapterLayout",chapterPlay:"Z2q6aa_chapterPlay",chapterPoster:"Z2q6aa_chapterPoster",chapterTitle:"Z2q6aa_chapterTitle",chapterVideo:"Z2q6aa_chapterVideo",chapters:"Z2q6aa_chapters",cover:"Z2q6aa_cover","cover-chromatic-coral":"Z2q6aa_cover-chromatic-coral","cover-chromatic-cyan":"Z2q6aa_cover-chromatic-cyan",coverAtmosphere:"Z2q6aa_coverAtmosphere",coverAtmosphereCanvas:"Z2q6aa_coverAtmosphereCanvas",coverAtmosphereNoise:"Z2q6aa_coverAtmosphereNoise",coverChromatic:"Z2q6aa_coverChromatic",coverDescription:"Z2q6aa_coverDescription",coverDescriptionEmoji:"Z2q6aa_coverDescriptionEmoji",coverDescriptionGroup:"Z2q6aa_coverDescriptionGroup",coverDescriptionText:"Z2q6aa_coverDescriptionText",coverImage:"Z2q6aa_coverImage",coverLine:"Z2q6aa_coverLine",coverLineInner:"Z2q6aa_coverLineInner",coverMedia:"Z2q6aa_coverMedia",coverTitle:"Z2q6aa_coverTitle",films:"Z2q6aa_films",ransomTile:"Z2q6aa_ransomTile",ransomTitle:"Z2q6aa_ransomTitle",ransomWord:"Z2q6aa_ransomWord",srOnly:"Z2q6aa_srOnly",stage:"Z2q6aa_stage",titleImage:"Z2q6aa_titleImage"})},70177,a=>{a.v({activeMeta:"JEanoa_activeMeta",activePlaceholder:"JEanoa_activePlaceholder",activeSlot:"JEanoa_activeSlot",activeTitle:"JEanoa_activeTitle",archiveFooter:"JEanoa_archiveFooter",archiveHead:"JEanoa_archiveHead",archiveTitle:"JEanoa_archiveTitle",closeBtn:"JEanoa_closeBtn",cta:"JEanoa_cta",ctaArrow:"JEanoa_ctaArrow","explore-caret-blink":"JEanoa_explore-caret-blink","explore-fade-in":"JEanoa_explore-fade-in","explore-item-in":"JEanoa_explore-item-in",filterTab:"JEanoa_filterTab",filters:"JEanoa_filters",grid:"JEanoa_grid",heading:"JEanoa_heading",item:"JEanoa_item",itemLabel:"JEanoa_itemLabel",itemMedia:"JEanoa_itemMedia",itemMediaWrap:"JEanoa_itemMediaWrap",itemMeta:"JEanoa_itemMeta",itemTitle:"JEanoa_itemTitle",overlay:"JEanoa_overlay",overlayInner:"JEanoa_overlayInner",ringCard:"JEanoa_ringCard",ringImg:"JEanoa_ringImg",ringLabel:"JEanoa_ringLabel",ringLabelText:"JEanoa_ringLabelText",ringStage:"JEanoa_ringStage",ringWorld:"JEanoa_ringWorld",section:"JEanoa_section",typeCaret:"JEanoa_typeCaret",viewCursor:"JEanoa_viewCursor",viewCursorLabel:"JEanoa_viewCursorLabel"})},48545,a=>{a.v({frost:"r0ZH3q_frost",opticsCanvas:"r0ZH3q_opticsCanvas",slice:"r0ZH3q_slice",surface:"r0ZH3q_surface",transition:"r0ZH3q_transition",veil:"r0ZH3q_veil"})},65798,a=>{a.v({ctaText:"_24LTna_ctaText",currentPage:"_24LTna_currentPage",edgeCredit:"_24LTna_edgeCredit","eye-smoke-rise":"_24LTna_eye-smoke-rise",eyeLogo:"_24LTna_eyeLogo",eyeSmoke:"_24LTna_eyeSmoke",focus:"_24LTna_focus",focusLead:"_24LTna_focusLead",focusOriginal:"_24LTna_focusOriginal",heroCopy:"_24LTna_heroCopy",heroText:"_24LTna_heroText",interface:"_24LTna_interface",keywordBaseline:"_24LTna_keywordBaseline",keywordStage:"_24LTna_keywordStage",keywordWord:"_24LTna_keywordWord",logoSwap:"_24LTna_logoSwap",madeBy:"_24LTna_madeBy",menuButton:"_24LTna_menuButton",menuCta:"_24LTna_menuCta",menuCtaSkin:"_24LTna_menuCtaSkin",menuList:"_24LTna_menuList",menuPanel:"_24LTna_menuPanel",menuSkinLink:"_24LTna_menuSkinLink",menuViewport:"_24LTna_menuViewport",name:"_24LTna_name",navigation:"_24LTna_navigation",navigationFrame:"_24LTna_navigationFrame",navigationGlass:"_24LTna_navigationGlass",navigationShell:"_24LTna_navigationShell",navigationThresholdDark:"_24LTna_navigationThresholdDark",navigationThresholdGlass:"_24LTna_navigationThresholdGlass",navigationThresholdLight:"_24LTna_navigationThresholdLight",navigationThresholdOverlay:"_24LTna_navigationThresholdOverlay",navigationThresholdShell:"_24LTna_navigationThresholdShell",orbitItem:"_24LTna_orbitItem",role:"_24LTna_role","scroll-cue-step":"_24LTna_scroll-cue-step",scrollCue:"_24LTna_scrollCue",scrollCueMouse:"_24LTna_scrollCueMouse",scrollCueTouch:"_24LTna_scrollCueTouch","signature-tip":"_24LTna_signature-tip",signatureLogo:"_24LTna_signatureLogo",signatureTip:"_24LTna_signatureTip",slotGlyph:"_24LTna_slotGlyph",slotLabel:"_24LTna_slotLabel",slotWindow:"_24LTna_slotWindow",slotWord:"_24LTna_slotWord","sound-bar-eq":"_24LTna_sound-bar-eq",soundBars:"_24LTna_soundBars",soundToggle:"_24LTna_soundToggle",srOnly:"_24LTna_srOnly",startScrollCue:"_24LTna_startScrollCue",title:"_24LTna_title",videoCard:"_24LTna_videoCard",videoCardLabel:"_24LTna_videoCardLabel",videoCardPoster:"_24LTna_videoCardPoster",videoCardShade:"_24LTna_videoCardShade",videoPlayIcon:"_24LTna_videoPlayIcon",videoShowcase:"_24LTna_videoShowcase",walkScrollCue:"_24LTna_walkScrollCue",wordmark:"_24LTna_wordmark"})},65583,a=>{a.v({caption:"StD7Sq_caption",frame:"StD7Sq_frame",frameButton:"StD7Sq_frameButton",frameMedia:"StD7Sq_frameMedia",frameReveal:"StD7Sq_frameReveal",head:"StD7Sq_head",inner:"StD7Sq_inner",note:"StD7Sq_note",stage:"StD7Sq_stage",strip:"StD7Sq_strip",strips:"StD7Sq_strips",table:"StD7Sq_table",title:"StD7Sq_title",word:"StD7Sq_word"})},61129,a=>{a.v({atmosphere:"KWXRMG_atmosphere",noise:"KWXRMG_noise","paper-atmosphere-shift":"KWXRMG_paper-atmosphere-shift"})},28277,a=>{a.v({arrival:"lrZlXa_arrival",arrivalScale:"lrZlXa_arrivalScale",canvas:"lrZlXa_canvas","fallback-vortex":"lrZlXa_fallback-vortex",fallbackPortal:"lrZlXa_fallbackPortal",hud:"lrZlXa_hud",overlay:"lrZlXa_overlay",percentage:"lrZlXa_percentage",poster:"lrZlXa_poster",shell:"lrZlXa_shell",visuallyHidden:"lrZlXa_visuallyHidden"})},68954,a=>{a.v({blackField:"p7M9Fa_blackField",threshold:"p7M9Fa_threshold",trail:"p7M9Fa_trail",trailItem:"p7M9Fa_trailItem",trailVideo:"p7M9Fa_trailVideo",whiteField:"p7M9Fa_whiteField"})},57301,a=>{a.v({canvas:"yLY5ua_canvas",poster:"yLY5ua_poster",scene:"yLY5ua_scene"})},18361,a=>{a.v({edge:"_2nV_1W_edge",edgeFill:"_2nV_1W_edgeFill",film:"_2nV_1W_film",frame:"_2nV_1W_frame",pjCursor:"_2nV_1W_pjCursor",pjCursorArrow:"_2nV_1W_pjCursorArrow",pjCursorLabel:"_2nV_1W_pjCursorLabel",reel:"_2nV_1W_reel",stage:"_2nV_1W_stage"})},58218,a=>{a.v({caption:"jCpc1W_caption",clearance:"jCpc1W_clearance",cover:"jCpc1W_cover",coverCopy:"jCpc1W_coverCopy",coverTitle:"jCpc1W_coverTitle",csCursor:"jCpc1W_csCursor",csCursorArrow:"jCpc1W_csCursorArrow",csCursorLabel:"jCpc1W_csCursorLabel",cue:"jCpc1W_cue","cue-nudge":"jCpc1W_cue-nudge",cueArrow:"jCpc1W_cueArrow",cueGlyph:"jCpc1W_cueGlyph",cueLabel:"jCpc1W_cueLabel",cueMouse:"jCpc1W_cueMouse",cuePlay:"jCpc1W_cuePlay",cueTouch:"jCpc1W_cueTouch",feed:"jCpc1W_feed",infoControl:"jCpc1W_infoControl",infoDescription:"jCpc1W_infoDescription",infoMark:"jCpc1W_infoMark",infoTooltipInner:"jCpc1W_infoTooltipInner",infoTrigger:"jCpc1W_infoTrigger",list:"jCpc1W_list",listButton:"jCpc1W_listButton",listContext:"jCpc1W_listContext",listCredit:"jCpc1W_listCredit",listDetails:"jCpc1W_listDetails",listDiscipline:"jCpc1W_listDiscipline",listItem:"jCpc1W_listItem",listLine:"jCpc1W_listLine",listPoster:"jCpc1W_listPoster",listTitle:"jCpc1W_listTitle",moviola:"jCpc1W_moviola",play:"jCpc1W_play",playLabel:"jCpc1W_playLabel",rail:"jCpc1W_rail",railClock:"jCpc1W_railClock",railFill:"jCpc1W_railFill",railHead:"jCpc1W_railHead",railLine:"jCpc1W_railLine",railTotal:"jCpc1W_railTotal",readingProbe:"jCpc1W_readingProbe",stage:"jCpc1W_stage",tailLine:"jCpc1W_tailLine",target:"jCpc1W_target",targetActive:"jCpc1W_targetActive",targets:"jCpc1W_targets",works:"jCpc1W_works"})},48536,a=>{a.v({outro:"U19gTW_outro",outroHandoff:"U19gTW_outroHandoff",outroLayout:"U19gTW_outroLayout",outroMedia:"U19gTW_outroMedia",outroTitle:"U19gTW_outroTitle"})},19811,a=>{a.v({face:"ODUDzq_face",gateInner:"ODUDzq_gateInner",gateShape:"ODUDzq_gateShape",mobileCarry:"ODUDzq_mobileCarry",mobileCarryCaption:"ODUDzq_mobileCarryCaption",mobileCarryPoster:"ODUDzq_mobileCarryPoster",mobileCarryStrip:"ODUDzq_mobileCarryStrip",runway:"ODUDzq_runway",viewport:"ODUDzq_viewport",void:"ODUDzq_void",voidCanvas:"ODUDzq_voidCanvas"})}];

//# sourceMappingURL=_0xbzksoy7kwm-._.js.map