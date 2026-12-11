import{t as e}from"../chunks/toast-o-oI4DEt.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/x-B0bUUmIE.js";import{log as r}from"../shared/log-DJU3a264.js";import"../chunks/toast-DF_pQH4c.js";function i(i){let a=e();i.innerHTML=`
    <button>New Message</button>
    <ui-toast-region aria-label="Messages">
      <template>
        <ui-toast>
          <span data-slot="media"></span>
          <div data-slot="stack">
            <ui-toast-title></ui-toast-title>
            <ui-toast-description></ui-toast-description>
          </div>
          <ui-toast-action><button data-variant="solid"></button></ui-toast-action>
          <ui-toast-close>
            <button aria-label="Close">${t(n,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-toast-close>
        </ui-toast>
      </template>
    </ui-toast-region>
  `;let o=i.querySelector(`ui-toast-region`);return o.toaster=a,o.renderToast=(e,t)=>{t.querySelector(`[data-slot='media']`).textContent=e.data.initials},i.querySelector(`button`).addEventListener(`click`,()=>a({title:`Hollis Grant`,description:`Can you review the draft?`,data:{initials:`HG`},action:{label:`Reply`,onAction:()=>r(i,`Replying to Hollis Grant`)}})),()=>{a.dismiss()}}export{i as mount};