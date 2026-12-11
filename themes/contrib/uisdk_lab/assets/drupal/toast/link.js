import{f as a}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import"../chunks/chunk-EY4UNVZD.js";function r(t){let e=a();t.hasChildNodes()||(t.innerHTML=`
    <button>Send Invoice</button>
    <ui-toast-region>
      <template>
        <ui-toast>
          <div data-slot="stack">
            <ui-toast-title></ui-toast-title>
            <ui-toast-description></ui-toast-description>
          </div>
          <ui-toast-action><a data-variant="solid"></a></ui-toast-action>
        </ui-toast>
      </template>
    </ui-toast-region>
  `);let i=t.querySelector("ui-toast-region");return i.toaster=e,i.renderToast=(o,n)=>{o.action?.href&&(n.querySelector("a").href=o.action.href)},t.querySelector("button").addEventListener("click",()=>e("Invoice sent",{description:"Hollis Grant \xB7 $240.00",action:{label:"View",href:"#"}})),()=>{e.dismiss()}}export{r as mount};
