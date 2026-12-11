import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{a,ja as i}from"../chunks/chunk-V4LHUZ3D.js";var o=a(i,{"aria-hidden":"true"}).outerHTML;function c(t){t.hasChildNodes()||(t.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Clear Rating</button>
      </div>
      <ui-rating aria-label="Rating" default-value="4">
        <template><ui-rating-item>${o}</ui-rating-item></template>
      </ui-rating>
    </div>
  `);let e=t.querySelector("ui-rating");e.addEventListener("valuechange",l=>{let{value:r,reason:u}=l.detail;n(t,`value: ${r} (${u})`)}),t.querySelector('[data-slot="controls"] button').addEventListener("click",()=>e.api.setValue(null))}export{c as mount};
