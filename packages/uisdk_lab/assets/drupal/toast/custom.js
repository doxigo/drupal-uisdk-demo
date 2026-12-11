import{f as n}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{a as s}from"../chunks/chunk-M6JXTHZX.js";import"../chunks/chunk-EY4UNVZD.js";import{a,wa as o}from"../chunks/chunk-V4LHUZ3D.js";function m(t){let e=n();t.hasChildNodes()||(t.innerHTML=`
    <button>New Message</button>
    <ui-toast-region aria-label="Messages">
      <template>
        <ui-toast>
          <span data-slot="media"></span>
          <div data-slot="stack">
            <ui-toast-title></ui-toast-title>
            <ui-toast-description></ui-toast-description>
          </div>
          <ui-toast-action><button data-variant="solid"></button></ui-toast-action>
          <ui-toast-close>
            <button aria-label="Close">${a(o,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-toast-close>
        </ui-toast>
      </template>
    </ui-toast-region>
  `);let i=t.querySelector("ui-toast-region");return i.toaster=e,i.renderToast=(r,l)=>{l.querySelector("[data-slot='media']").textContent=r.data.initials},t.querySelector("button").addEventListener("click",()=>e({title:"Hollis Grant",description:"Can you review the draft?",data:{initials:"HG"},action:{label:"Reply",onAction:()=>s(t,"Replying to Hollis Grant")}})),()=>{e.dismiss()}}export{m as mount};
