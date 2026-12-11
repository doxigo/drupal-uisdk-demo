import"../chunks/chunk-NGQIJO2I.js";import{b as v}from"../chunks/chunk-PP22WTEI.js";import"../chunks/chunk-VWVEH3JG.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-AWMS2VAZ.js";import{a as h,n as w}from"../chunks/chunk-V4LHUZ3D.js";function u(n,e){return v(n,e)}var p=Array.from({length:2e3},(n,e)=>({value:`job-${e+1}`,label:`job ${e+1}`,start:e*4,duration:60,children:Array.from({length:4},(t,r)=>({value:`job-${e+1}/step-${r+1}`,label:`step ${r+1}`,start:e*4+r*15,duration:15}))})),i=32,b=288;function S(n){n.hasChildNodes()||(n.innerHTML=`
    <div data-slot="scroll">
      <ui-waterfall aria-label="Build trace" default-expanded="job-1"></ui-waterfall>
    </div>
  `);let e=n.querySelector("div"),t=n.querySelector("ui-waterfall"),r=u(p,["job-1"]),d=new Map,f=()=>{t.style.height=`${r.length*i}px`,t.setAttribute("aria-rowcount",String(r.length));let o=Math.max(0,Math.floor(e.scrollTop/i)-4),m=Math.min(r.length,Math.ceil((e.scrollTop+b)/i)+4),l=new Map(r.slice(o,m).map(a=>[a.item.value,a]));for(let[a,s]of d)l.has(a)||(s.remove(),d.delete(a));for(let[a,{item:s,index:g}]of l){let c=d.get(a);c||(t.insertAdjacentHTML("beforeend",`<ui-waterfall-row value="${s.value}">
            <ui-waterfall-row-header>
              ${s.children?`<ui-waterfall-indicator>${h(w,{"aria-hidden":"true"}).outerHTML}</ui-waterfall-indicator>`:""}
              ${s.label}
            </ui-waterfall-row-header>
            <ui-waterfall-bar></ui-waterfall-bar>
          </ui-waterfall-row>`),c=t.lastElementChild,d.set(a,c)),c.style.top=`${g*i}px`,c.setAttribute("aria-rowindex",String(g+1))}};f(),t.range=[0,400],t.items=p,e.addEventListener("scroll",f),t.addEventListener("expandedchange",o=>{r=u(p,o.detail.value),f()}),t.addEventListener("highlight",o=>{let{index:m}=o.detail,l=m*i;l<e.scrollTop?e.scrollTop=l:l+i>e.scrollTop+e.clientHeight&&(e.scrollTop=l+i-e.clientHeight),f()})}export{S as mount};
