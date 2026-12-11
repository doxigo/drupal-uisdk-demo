import{t as e}from"../chunks/toast-o-oI4DEt.js";import{log as t}from"../shared/log-DJU3a264.js";import"../chunks/toast-DF_pQH4c.js";function n(n){let r=e({duration:1e4});return n.innerHTML=`
    <button>Send Message</button>
    <ui-toast-region shortcut="alt+t" aria-label="Alerts">
      <template>
        <ui-toast>
          <ui-toast-title></ui-toast-title>
          <ui-toast-action><button data-variant="solid"></button></ui-toast-action>
        </ui-toast>
      </template>
    </ui-toast-region>
  `,n.querySelector(`ui-toast-region`).toaster=r,n.querySelector(`button`).addEventListener(`click`,()=>r(`Message sent`,{action:{label:`Undo`,onAction:()=>t(n,`Message unsent`)}})),()=>{r.dismiss()}}export{n as mount};