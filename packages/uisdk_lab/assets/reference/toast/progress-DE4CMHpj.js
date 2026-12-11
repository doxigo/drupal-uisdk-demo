import{t as e}from"../chunks/toast-o-oI4DEt.js";import"../chunks/toast-DF_pQH4c.js";function t(t){let n=e();return t.innerHTML=`
    <button>Save Changes</button>
    <ui-toast-region>
      <template>
        <ui-toast>
          <ui-toast-title></ui-toast-title>
          <ui-toast-progress></ui-toast-progress>
        </ui-toast>
      </template>
    </ui-toast-region>
  `,t.querySelector(`ui-toast-region`).toaster=n,t.querySelector(`button`).addEventListener(`click`,()=>n(`Changes saved`)),()=>{n.dismiss()}}export{t as mount};