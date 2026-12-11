import{t as e}from"../chunks/waterfall-CJF_WHch.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";var r=Array.from({length:2e3},(e,t)=>({value:`job-${t+1}`,label:`job ${t+1}`,start:t*4,duration:60,children:Array.from({length:4},(e,n)=>({value:`job-${t+1}/step-${n+1}`,label:`step ${n+1}`,start:t*4+n*15,duration:15}))})),i=32,a=288;function o(o){o.innerHTML=`
    <div data-slot="scroll">
      <ui-waterfall aria-label="Build trace" default-expanded="job-1"></ui-waterfall>
    </div>
  `;let s=o.querySelector(`div`),c=o.querySelector(`ui-waterfall`),l=e(r,[`job-1`]),u=/* @__PURE__ */ new Map,d=()=>{c.style.height=`${l.length*i}px`,c.setAttribute(`aria-rowcount`,String(l.length));let e=Math.max(0,Math.floor(s.scrollTop/i)-4),r=Math.min(l.length,Math.ceil((s.scrollTop+a)/i)+4),o=new Map(l.slice(e,r).map(e=>[e.item.value,e]));for(let[e,t]of u)o.has(e)||(t.remove(),u.delete(e));for(let[e,{item:r,index:a}]of o){let o=u.get(e);o||(c.insertAdjacentHTML(`beforeend`,`<ui-waterfall-row value="${r.value}">
            <ui-waterfall-row-header>
              ${r.children?`<ui-waterfall-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-waterfall-indicator>`:``}
              ${r.label}
            </ui-waterfall-row-header>
            <ui-waterfall-bar></ui-waterfall-bar>
          </ui-waterfall-row>`),o=c.lastElementChild,u.set(e,o)),o.style.top=`${a*i}px`,o.setAttribute(`aria-rowindex`,String(a+1))}};d(),c.range=[0,400],c.items=r,s.addEventListener(`scroll`,d),c.addEventListener(`expandedchange`,t=>{l=e(r,t.detail.value),d()}),c.addEventListener(`highlight`,e=>{let{index:t}=e.detail,n=t*i;n<s.scrollTop?s.scrollTop=n:n+i>s.scrollTop+s.clientHeight&&(s.scrollTop=n+i-s.clientHeight),d()})}export{o as mount};