import{a as m,l as h}from"../chunks/chunk-V4LHUZ3D.js";var d=Array.from({length:1e4},(e,t)=>({value:`item-${t+1}`,label:`Item ${t+1}`}));function b(e,t,i,r){let n=Math.max(0,Math.floor(e/r)-4),s=Math.min(i,Math.ceil((e+t)/r)+4);return{start:n,end:s}}function v(e,t,i,r){let n=e*r;return n<t?n:n+r>t+i?n+r-i:t}var o=32,f=288;function M(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Item</ui-field-label>
      <ui-select placeholder="Select an item">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${m(h,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <div style="height: ${f}px">
            <ui-select-list>
              <div style="height: ${d.length*o}px"></div>
            </ui-select-list>
          </div>
        </ui-select-content>
      </ui-select>
    </ui-field>
  `);let t=e.querySelector("ui-select"),i=e.querySelector("ui-select-content > div"),r=e.querySelector("ui-select-list > div"),n=new Map,s=()=>{let{start:a,end:c}=b(i.scrollTop,f,d.length,o);for(let[l,u]of n)l>=a&&l<c||(u.remove(),n.delete(l));for(let l=a;l<c;l++){if(n.has(l))continue;let u=d[l];r.insertAdjacentHTML("beforeend",`<ui-select-item value="${u.value}" label="${u.label}" index="${l}" style="top: ${l*o}px; height: ${o}px">${u.label}</ui-select-item>`),n.set(l,r.lastElementChild)}};s(),t.items=d,i.addEventListener("scroll",s),t.addEventListener("highlight",a=>{let{index:c}=a.detail;c<0||(i.scrollTop=v(c,i.scrollTop,i.clientHeight,o),s())})}export{M as mount};
