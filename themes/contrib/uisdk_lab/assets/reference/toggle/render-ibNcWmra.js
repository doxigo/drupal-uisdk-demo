import"../chunks/toggle-B8e01pTE.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";var t=[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`}]];function n(n){n.innerHTML=`
    <ui-toggle>
      <button aria-label="Favorite">
        <ui-toggle-icon>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-toggle-icon>
      </button>
    </ui-toggle>
  `;let r=n.querySelector(`ui-toggle`),i=n.querySelector(`svg`),a=e=>i.setAttribute(`fill`,e?`currentColor`:`none`);a(r.pressed===!0),r.addEventListener(`pressedchange`,e=>a(e.detail.value))}export{n as mount};