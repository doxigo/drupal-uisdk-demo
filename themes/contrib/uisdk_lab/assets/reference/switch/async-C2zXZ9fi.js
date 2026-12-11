import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/loader-circle-BrJxa75y.js";import{log as n}from"../shared/log-DJU3a264.js";import"../chunks/switch-BUtzRxGL.js";var r=e=>new Promise(e=>setTimeout(e,800));function i(i){i.innerHTML=`
    <label data-slot="label">
      Automatic backups
      <ui-switch aria-busy="false">
        <ui-switch-thumb></ui-switch-thumb>
      </ui-switch>
    </label>
  `;let a=i.querySelector(`ui-switch`),o=i.querySelector(`ui-switch-thumb`),s=!1;a.addEventListener(`checkedchange`,c=>{let{value:l,reason:u,source:d}=c.detail;(u!==`imperative`||d===`agent`)&&(c.preventDefault(),!s&&(s=!0,a.setAttribute(`aria-busy`,`true`),o.replaceChildren(e(t,{"data-slot":`spinner`,"aria-hidden":`true`})),n(i,`Saving…`),r(l).then(()=>{s=!1,a.api.setChecked(l,{reason:`imperative`}),a.setAttribute(`aria-busy`,`false`),o.replaceChildren(),n(i,`Saved: ${l?`on`:`off`}`)})))})}export{i as mount};