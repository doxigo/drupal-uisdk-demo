import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/loader-circle-BrJxa75y.js";import"../chunks/button-BCnIAjrq.js";var n=[[`path`,{d:`M12 17V3`}],[`path`,{d:`m6 11 6 6 6-6`}],[`path`,{d:`M19 21H5`}]],r=e=>new Promise(t=>setTimeout(t,e));function i(i){i.innerHTML=`
    <ui-button pending-announcement="Saving">
      <button>
        ${e(n,{"data-show":`idle`,"aria-hidden":`true`}).outerHTML}
        ${e(t,{"data-show":`pending`,"data-slot":`spinner`,"aria-hidden":`true`}).outerHTML}
        Save
      </button>
    </ui-button>
  `,i.querySelector(`ui-button`).addEventListener(`action`,e=>e.detail.waitUntil(r(1500)))}export{i as mount};