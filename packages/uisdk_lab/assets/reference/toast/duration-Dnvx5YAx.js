import{t as e}from"../chunks/toast-o-oI4DEt.js";import"../chunks/toast-DF_pQH4c.js";function t(t){let n=e();t.innerHTML=`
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
  `,t.querySelector(`ui-toast-region`).toaster=n;let[r,i,a]=t.querySelectorAll(`button`);return r.addEventListener(`click`,()=>n(`Link copied`,{duration:1e3})),i.addEventListener(`click`,()=>n(`Changes saved`)),a.addEventListener(`click`,()=>n(`Your session expires in 5 minutes`,{duration:1/0,dismissible:!1,cancel:{label:`Got It`}})),()=>{n.dismiss()}}export{t as mount};