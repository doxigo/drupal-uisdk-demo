import{f as n}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import"../chunks/chunk-EY4UNVZD.js";import{a as o,k as a}from"../chunks/chunk-V4LHUZ3D.js";var s=[{title:"Event created",description:"Friday, June 12 at 10:00 AM"},{title:"Message sent"},{title:"Hollis Grant joined",description:"They can now edit the Launch plan and see its comments."},{title:"Changes saved"},{title:"Invoice sent",description:"In\xE8s Moreau \xB7 $240.00"},{title:"Photos uploaded",description:"12 photos added to Summer trip"}];function u(t){let e=n(),d=0;t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${o(a,{"aria-hidden":"true"}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Always expanded
        </label>
      </div>
      <button>Add Toast</button>
      <ui-toast-region max-visible="4">
        <template>
          <ui-toast>
            <div data-slot="stack">
              <ui-toast-title></ui-toast-title>
              <ui-toast-description></ui-toast-description>
            </div>
          </ui-toast>
        </template>
      </ui-toast-region>
    </div>
  `);let i=t.querySelector("ui-toast-region");return i.toaster=e,t.querySelector("ui-checkbox").addEventListener("checkedchange",c=>{i.expanded=c.detail.value===!0}),t.querySelector("button").addEventListener("click",()=>e(s[d++%s.length])),()=>{e.dismiss()}}export{u as mount};
