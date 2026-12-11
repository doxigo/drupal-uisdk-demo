import{f as o}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{a}from"../chunks/chunk-M6JXTHZX.js";import"../chunks/chunk-EY4UNVZD.js";function s(t){let e=o({duration:1e4});return t.hasChildNodes()||(t.innerHTML=`
    <button>Send Message</button>
    <ui-toast-region shortcut="alt+t" aria-label="Alerts">
      <template>
        <ui-toast>
          <ui-toast-title></ui-toast-title>
          <ui-toast-action><button data-variant="solid"></button></ui-toast-action>
        </ui-toast>
      </template>
    </ui-toast-region>
  `),t.querySelector("ui-toast-region").toaster=e,t.querySelector("button").addEventListener("click",()=>e("Message sent",{action:{label:"Undo",onAction:()=>a(t,"Message unsent")}})),()=>{e.dismiss()}}export{s as mount};
