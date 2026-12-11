import{t as e}from"../chunks/toast-o-oI4DEt.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/circle-check-U4T8yScl.js";import{t as r}from"../chunks/info-Bq1CfeLE.js";import{t as i}from"../chunks/loader-circle-BrJxa75y.js";import"../chunks/toast-DF_pQH4c.js";var a=[[`path`,{d:`m15 9-6 6`}],[`path`,{d:`M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z`}],[`path`,{d:`m9 9 6 6`}]],o=[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`}],[`path`,{d:`M12 9v4`}],[`path`,{d:`M12 17h.01`}]],s=()=>new Promise(e=>setTimeout(e,2e3));function c(c){let l=e();c.innerHTML=`
    <div data-slot="row">
      <button>Default</button>
      <button>Success</button>
      <button>Info</button>
      <button>Warning</button>
      <button>Error</button>
      <button>Loading</button>
    </div>
    <ui-toast-region>
      <template>
        <ui-toast>
          ${t(n,{"data-show":`success`,"aria-hidden":`true`}).outerHTML}
          ${t(r,{"data-show":`info`,"aria-hidden":`true`}).outerHTML}
          ${t(o,{"data-show":`warning`,"aria-hidden":`true`}).outerHTML}
          ${t(a,{"data-show":`error`,"aria-hidden":`true`}).outerHTML}
          ${t(i,{"data-show":`loading`,"aria-hidden":`true`}).outerHTML}
          <ui-toast-title></ui-toast-title>
        </ui-toast>
      </template>
    </ui-toast-region>
  `,c.querySelector(`ui-toast-region`).toaster=l;let[u,d,f,p,m,h]=c.querySelectorAll(`button`);return u.addEventListener(`click`,()=>l(`Event created`)),d.addEventListener(`click`,()=>l.success(`Changes saved`)),f.addEventListener(`click`,()=>l.info(`A new version is available`)),p.addEventListener(`click`,()=>l.warning(`Storage is almost full`)),m.addEventListener(`click`,()=>l.error(`Couldn't save changes`)),h.addEventListener(`click`,()=>l.promise(s,{loading:`Uploading photos…`,success:`Photos uploaded`,error:`Upload failed`})),()=>{l.dismiss()}}export{c as mount};