import{t as e}from"../chunks/toast-o-oI4DEt.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/circle-check-U4T8yScl.js";import{t as r}from"../chunks/loader-circle-BrJxa75y.js";import{log as i}from"../shared/log-DJU3a264.js";import"../chunks/toast-DF_pQH4c.js";function a(a){let o=e(),s;function c(){clearInterval(s);let e=o.loading(`Uploading report.pdf… 0%`,{id:`upload`}),t=0;s=setInterval(()=>{t+=20;let n=t>=100,r=o.update(e,n?{title:`Report uploaded`,type:`success`}:{title:`Uploading report.pdf… ${t}%`});r||i(a,`Upload canceled`),(n||!r)&&clearInterval(s)},700)}a.innerHTML=`
    <div data-slot="row">
      <button>Upload Report</button>
      <button>Cancel Upload</button>
      <button>Dismiss All</button>
    </div>
    <ui-toast-region>
      <template>
        <ui-toast>
          ${t(n,{"data-show":`success`,"aria-hidden":`true`}).outerHTML}
          ${t(r,{"data-show":`loading`,"aria-hidden":`true`}).outerHTML}
          <ui-toast-title></ui-toast-title>
        </ui-toast>
      </template>
    </ui-toast-region>
  `,a.querySelector(`ui-toast-region`).toaster=o;let[l,u,d]=a.querySelectorAll(`button`);return l.addEventListener(`click`,c),u.addEventListener(`click`,()=>o.dismiss(`upload`)),d.addEventListener(`click`,()=>o.dismiss()),()=>{clearInterval(s),o.dismiss()}}export{a as mount};