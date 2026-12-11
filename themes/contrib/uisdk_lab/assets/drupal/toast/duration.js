import{f as i}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import"../chunks/chunk-EY4UNVZD.js";function u(e){let t=i();e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="row">
      <button>1 Second</button>
      <button>5 Seconds</button>
      <button>Until Dismissed</button>
    </div>
    <ui-toast-region>
      <template>
        <ui-toast>
          <ui-toast-title></ui-toast-title>
          <ui-toast-close><button data-variant="solid"></button></ui-toast-close>
        </ui-toast>
      </template>
    </ui-toast-region>
  `),e.querySelector("ui-toast-region").toaster=t;let[s,n,o]=e.querySelectorAll("button");return s.addEventListener("click",()=>t("Link copied",{duration:1e3})),n.addEventListener("click",()=>t("Changes saved")),o.addEventListener("click",()=>t("Your session expires in 5 minutes",{duration:1/0,dismissible:!1,cancel:{label:"Got It"}})),()=>{t.dismiss()}}export{u as mount};
