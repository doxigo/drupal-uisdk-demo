import{a as l,k as c,x as r}from"../chunks/chunk-V4LHUZ3D.js";var a="npm install @ui-sdk/web";function p(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="row">
      <code>${a}</code>
      <ui-tooltip close-on-press="false">
        <ui-tooltip-trigger><button></button></ui-tooltip-trigger>
        <ui-tooltip-content></ui-tooltip-content>
      </ui-tooltip>
    </div>
  `);let u=t.querySelector("ui-tooltip"),o=t.querySelector("button"),s=t.querySelector("ui-tooltip-content"),n=e=>{let i=e?"Copied":"Copy";o.setAttribute("aria-label",i),o.replaceChildren(l(e?c:r,{"aria-hidden":"true"})),s.textContent=i};n(!1),o.addEventListener("click",()=>{navigator.clipboard?.writeText(a).catch(()=>{}),n(!0)}),u.addEventListener("openchangecomplete",e=>{e.detail.value||n(!1)})}export{p as mount};
