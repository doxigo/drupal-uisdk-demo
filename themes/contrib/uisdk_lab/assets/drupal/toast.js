import{f as o}from"./chunks/chunk-3T5ZIO57.js";import"./chunks/chunk-KITQN7FH.js";import"./chunks/chunk-XQ5OPAMS.js";import"./chunks/chunk-HCBECTZ3.js";import"./chunks/chunk-AWMS2VAZ.js";import{a as i}from"./chunks/chunk-M6JXTHZX.js";import"./chunks/chunk-EY4UNVZD.js";function s(t){let e=o();return t.hasChildNodes()||(t.innerHTML=`
    <button>Create Event</button>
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
  `),t.querySelector("ui-toast-region").toaster=e,t.querySelector("button").addEventListener("click",()=>e("Event created",{description:"Friday, June 12 at 10:00 AM",action:{label:"Undo",onAction:()=>i(t,"Event removed")}})),()=>{e.dismiss()}}export{s as mount};
