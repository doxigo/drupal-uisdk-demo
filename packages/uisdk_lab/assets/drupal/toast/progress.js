import{f as s}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import"../chunks/chunk-EY4UNVZD.js";function o(t){let e=s();return t.hasChildNodes()||(t.innerHTML=`
    <button>Save Changes</button>
    <ui-toast-region>
      <template>
        <ui-toast>
          <ui-toast-title></ui-toast-title>
          <ui-toast-progress></ui-toast-progress>
        </ui-toast>
      </template>
    </ui-toast-region>
  `),t.querySelector("ui-toast-region").toaster=e,t.querySelector("button").addEventListener("click",()=>e("Changes saved")),()=>{e.dismiss()}}export{o as mount};
