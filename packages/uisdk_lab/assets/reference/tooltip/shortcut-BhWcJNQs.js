import{t as e}from"../chunks/shortcuts-Dmrm44IG.js";import"../chunks/tooltip-DRWUaR2t.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/save-bIvGFop8.js";import{log as r}from"../shared/log-DJU3a264.js";function i(i){i.innerHTML=`
    <div data-slot="row">
      <ui-tooltip shortcut="mod+s">
        <ui-tooltip-trigger>
          <button aria-label="Save">${t(n,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-tooltip-trigger>
        <ui-tooltip-content>
          Save
          <ui-tooltip-shortcut></ui-tooltip-shortcut>
        </ui-tooltip-content>
      </ui-tooltip>
      <ui-tooltip shortcut="mod+shift+e">
        <ui-tooltip-trigger><button>Share</button></ui-tooltip-trigger>
        <ui-tooltip-content>
          Share with your team
          <ui-tooltip-shortcut></ui-tooltip-shortcut>
        </ui-tooltip-content>
      </ui-tooltip>
    </div>
  `;let a=()=>r(i,`Saved`),o=()=>r(i,`Shared`),[s,c]=i.querySelectorAll(`button`);s.addEventListener(`click`,a),c.addEventListener(`click`,o);let l=e(`mod+s`,a),u=e(`mod+shift+e`,o);return()=>{l(),u()}}export{i as mount};