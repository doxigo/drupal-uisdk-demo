import{f as s}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{a as e}from"../chunks/chunk-M6JXTHZX.js";import"../chunks/chunk-EY4UNVZD.js";function u(t){let i=s();return t.hasChildNodes()||(t.innerHTML=`
    <button>Archive Message</button>
    <ui-toast-region>
      <template>
        <ui-toast>
          <ui-toast-title></ui-toast-title>
          <ui-toast-close><button></button></ui-toast-close>
          <ui-toast-action><button data-variant="solid"></button></ui-toast-action>
        </ui-toast>
      </template>
    </ui-toast-region>
  `),t.querySelector("ui-toast-region").toaster=i,t.querySelector("button").addEventListener("click",()=>i("Message archived",{action:{label:"Undo",onAction:()=>e(t,"Message restored")},cancel:{label:"Dismiss",onCancel:()=>e(t,"Kept archived")},onDismiss:({reason:o})=>e(t,`Closed (${o})`)})),()=>{i.dismiss()}}export{u as mount};
