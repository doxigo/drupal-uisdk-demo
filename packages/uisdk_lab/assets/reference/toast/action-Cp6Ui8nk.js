import{t as e}from"../chunks/toast-o-oI4DEt.js";import{log as t}from"../shared/log-DJU3a264.js";import"../chunks/toast-DF_pQH4c.js";function n(n){let r=e();return n.innerHTML=`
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
  `,n.querySelector(`ui-toast-region`).toaster=r,n.querySelector(`button`).addEventListener(`click`,()=>r(`Message archived`,{action:{label:`Undo`,onAction:()=>t(n,`Message restored`)},cancel:{label:`Dismiss`,onCancel:()=>t(n,`Kept archived`)},onDismiss:({reason:e})=>t(n,`Closed (${e})`)})),()=>{r.dismiss()}}export{n as mount};