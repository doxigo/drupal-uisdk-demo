import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/moon-CqS8wJZY.js";import"../chunks/switch-BUtzRxGL.js";var n=[[`circle`,{cx:`12`,cy:`12`,r:`4`}],[`path`,{d:`M12 2v2`}],[`path`,{d:`M12 20v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`m17.66 17.66 1.41 1.41`}],[`path`,{d:`M2 12h2`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m6.34 17.66-1.41 1.41`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}]];function r(r){r.innerHTML=`
    <label data-slot="label">
      Dark mode
      <ui-switch>
        <ui-switch-thumb></ui-switch-thumb>
      </ui-switch>
    </label>
  `;let i=r.querySelector(`ui-switch`),a=r.querySelector(`ui-switch-thumb`),o=r=>a.replaceChildren(e(r?t:n,{"aria-hidden":`true`}));o(i.checked),i.addEventListener(`checkedchange`,e=>o(e.detail.value))}export{r as mount};