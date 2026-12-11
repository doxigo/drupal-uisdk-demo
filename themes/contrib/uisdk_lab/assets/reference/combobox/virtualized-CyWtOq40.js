import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=Array.from({length:1e4},(e,t)=>({value:`item-${t+1}`,label:`Item ${t+1}`}));function r(e,t,n,r){return{start:Math.max(0,Math.floor(e/r)-4),end:Math.min(n,Math.ceil((e+t)/r)+4)}}function i(e,t,n,r){let i=e*r;return i<t?i:i+r>t+n?i+r-n:t}var a=32,o=288;function s(s){s.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Item</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search 10,000 items…" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show items">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No items found.</ui-combobox-empty>
        <div>
          <ui-combobox-list></ui-combobox-list>
        </div>
      </ui-combobox-content>
    </ui-combobox>
  `;let c=s.querySelector(`ui-combobox`),l=s.querySelector(`ui-combobox-content > div`),u=s.querySelector(`ui-combobox-list`),d=n,f=e=>{let t=e.trim().toLowerCase();d=t?n.filter(e=>e.label.toLowerCase().includes(t)):n},p=/* @__PURE__ */ new Map,m=()=>{u.style.height=`${d.length*a}px`;let{start:e,end:t}=r(l.scrollTop,o,d.length,a),n=new Map(d.slice(e,t).map((t,n)=>[t.value,e+n]));for(let[e,t]of p)n.has(e)||(t.remove(),p.delete(e));for(let[e,t]of n){let n=p.get(e);if(n){n.setAttribute(`index`,String(t)),n.style.top=`${t*a}px`;continue}let r=d[t];u.insertAdjacentHTML(`beforeend`,`<ui-combobox-item value="${r.value}" label="${r.label}" index="${t}" style="top: ${t*a}px; height: ${a}px">${r.label}</ui-combobox-item>`),p.set(e,u.lastElementChild)}};m(),c.items=n,l.addEventListener(`scroll`,m),c.addEventListener(`querychange`,e=>{let{value:t,reason:n}=e.detail;f(n===`input-change`?t:``),m()}),c.addEventListener(`highlight`,e=>{let{index:t}=e.detail;t<0||(l.scrollTop=i(t,l.scrollTop,l.clientHeight,a),m())})}export{s as mount};