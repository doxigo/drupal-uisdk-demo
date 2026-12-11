import{t as e}from"../chunks/toast-o-oI4DEt.js";import{log as t}from"../shared/log-DJU3a264.js";import"../chunks/toast-DF_pQH4c.js";var n=()=>new Promise(e=>setTimeout(e,1500));function r(r){let i=e({duration:6e3});return r.innerHTML=`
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
  `,r.querySelector(`ui-toast-region`).toaster=i,r.querySelector(`button`).addEventListener(`click`,()=>i(`File deleted`,{description:`Q3 report.pdf`,action:{label:`Undo`,onAction:async e=>{let i=(e?.target)?.closest(`button`);i&&(i.textContent=`Restoring…`);try{await n()}catch(e){throw i&&(i.textContent=`Retry`),e}t(r,`Q3 report.pdf restored`)}}})),()=>{i.dismiss()}}export{r as mount};