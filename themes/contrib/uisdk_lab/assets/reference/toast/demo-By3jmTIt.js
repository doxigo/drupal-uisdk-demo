import{t as e}from"../chunks/toast-DgzjrjhH.js";import{log as t}from"../shared/log-DJU3a264.js";import"../chunks/toast-QAV-SCM8.js";function n(n){let r=e();return n.innerHTML=`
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
  `,n.querySelector(`ui-toast-region`).toaster=r,n.querySelector(`button`).addEventListener(`click`,()=>r(`Event created`,{description:`Friday, June 12 at 10:00 AM`,action:{label:`Undo`,onAction:()=>t(n,`Event removed`)}})),()=>{r.dismiss()}}export{n as mount};