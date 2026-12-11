import{f as n}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{a as i}from"../chunks/chunk-M6JXTHZX.js";import"../chunks/chunk-EY4UNVZD.js";var r=()=>new Promise(t=>setTimeout(t,1500));function c(t){let o=n({duration:6e3});return t.hasChildNodes()||(t.innerHTML=`
    <button>Delete File</button>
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
  `),t.querySelector("ui-toast-region").toaster=o,t.querySelector("button").addEventListener("click",()=>o("File deleted",{description:"Q3 report.pdf",action:{label:"Undo",onAction:async s=>{let e=s?.target?.closest("button");e&&(e.textContent="Restoring\u2026");try{await r()}catch(a){throw e&&(e.textContent="Retry"),a}i(t,"Q3 report.pdf restored")}}})),()=>{o.dismiss()}}export{c as mount};
