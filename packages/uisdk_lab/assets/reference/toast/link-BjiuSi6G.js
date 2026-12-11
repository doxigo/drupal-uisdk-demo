import{t as e}from"../chunks/toast-o-oI4DEt.js";import"../chunks/toast-DF_pQH4c.js";function t(t){let n=e();t.innerHTML=`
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
  `;let r=t.querySelector(`ui-toast-region`);return r.toaster=n,r.renderToast=(e,t)=>{e.action?.href&&(t.querySelector(`a`).href=e.action.href)},t.querySelector(`button`).addEventListener(`click`,()=>n(`Invoice sent`,{description:`Hollis Grant · $240.00`,action:{label:`View`,href:`#`}})),()=>{n.dismiss()}}export{t as mount};