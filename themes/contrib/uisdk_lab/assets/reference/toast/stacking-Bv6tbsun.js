import{t as e}from"../chunks/toast-o-oI4DEt.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import"../chunks/checkbox-CDxhCfLY.js";import"../chunks/toast-DF_pQH4c.js";var r=[{title:`Event created`,description:`Friday, June 12 at 10:00 AM`},{title:`Message sent`},{title:`Hollis Grant joined`,description:`They can now edit the Launch plan and see its comments.`},{title:`Changes saved`},{title:`Invoice sent`,description:`Inès Moreau · $240.00`},{title:`Photos uploaded`,description:`12 photos added to Summer trip`}];function i(i){let a=e(),o=0;i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Always expanded
        </label>
      </div>
      <button>Add Toast</button>
      <ui-toast-region max-visible="4">
        <template>
          <ui-toast>
            <div data-slot="stack">
              <ui-toast-title></ui-toast-title>
              <ui-toast-description></ui-toast-description>
            </div>
          </ui-toast>
        </template>
      </ui-toast-region>
    </div>
  `;let s=i.querySelector(`ui-toast-region`);return s.toaster=a,i.querySelector(`ui-checkbox`).addEventListener(`checkedchange`,e=>{s.expanded=e.detail.value===!0}),i.querySelector(`button`).addEventListener(`click`,()=>a(r[o++%r.length])),()=>{a.dismiss()}}export{i as mount};