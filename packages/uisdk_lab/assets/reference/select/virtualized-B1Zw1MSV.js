import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=Array.from({length:1e4},(e,t)=>({value:`item-${t+1}`,label:`Item ${t+1}`}));function r(e,t,n,r){return{start:Math.max(0,Math.floor(e/r)-4),end:Math.min(n,Math.ceil((e+t)/r)+4)}}function i(e,t,n,r){let i=e*r;return i<t?i:i+r>t+n?i+r-n:t}var a=32,o=288;function s(s){s.innerHTML=`
    <ui-field>
      <ui-field-label>Item</ui-field-label>
      <ui-select placeholder="Select an item">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <div style="height: ${o}px">
            <ui-select-list>
              <div style="height: ${n.length*a}px"></div>
            </ui-select-list>
          </div>
        </ui-select-content>
      </ui-select>
    </ui-field>
  `;let c=s.querySelector(`ui-select`),l=s.querySelector(`ui-select-content > div`),u=s.querySelector(`ui-select-list > div`),d=/* @__PURE__ */ new Map,f=()=>{let{start:e,end:t}=r(l.scrollTop,o,n.length,a);for(let[n,r]of d)n>=e&&n<t||(r.remove(),d.delete(n));for(let r=e;r<t;r++){if(d.has(r))continue;let e=n[r];u.insertAdjacentHTML(`beforeend`,`<ui-select-item value="${e.value}" label="${e.label}" index="${r}" style="top: ${r*a}px; height: ${a}px">${e.label}</ui-select-item>`),d.set(r,u.lastElementChild)}};f(),c.items=n,l.addEventListener(`scroll`,f),c.addEventListener(`highlight`,e=>{let{index:t}=e.detail;t<0||(l.scrollTop=i(t,l.scrollTop,l.clientHeight,a),f())})}export{s as mount};