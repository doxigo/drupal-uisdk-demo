import{f as i}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import"../chunks/chunk-EY4UNVZD.js";function d(t){let e=i(),n=0;function a(){let s=++n%2===1;return new Promise((r,u)=>setTimeout(()=>s?r():u(new Error("Network error")),1500))}function o(){e.promise(a,{loading:"Saving changes\u2026",success:"Changes saved",error:{title:"Couldn't save changes",description:"Check your connection and try again.",action:{label:"Retry",onAction:o}}})}return t.hasChildNodes()||(t.innerHTML=`
    <button>Save Changes</button>
    <ui-toast-region>
      <template>
        <ui-toast>
          <div data-slot="stack">
            <ui-toast-title></ui-toast-title>
            <ui-toast-description></ui-toast-description>
          </div>
          <ui-toast-action><button data-variant="solid"></button></ui-toast-action>
        </ui-toast>
      </template>
    </ui-toast-region>
  `),t.querySelector("ui-toast-region").toaster=e,t.querySelector("button").addEventListener("click",o),()=>{e.dismiss()}}export{d as mount};
