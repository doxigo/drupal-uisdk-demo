import"../chunks/tooltip-DRWUaR2t.js";import"../chunks/field-hx8J33oV.js";import"../chunks/input-DcMxCt4y.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Post title</ui-field-label>
        <ui-input>
          <input />
        </ui-input>
      </ui-field>
      <ui-tooltip>
        <ui-tooltip-trigger><button data-variant="solid" aria-disabled="true">Publish</button></ui-tooltip-trigger>
        <ui-tooltip-content side="right">Add a title to publish</ui-tooltip-content>
      </ui-tooltip>
    </div>
  `;let n=t.querySelector(`input`),r=t.querySelector(`ui-tooltip`),i=t.querySelector(`button`),a=()=>n.value.trim();n.addEventListener(`input`,()=>{let e=!a();e?i.setAttribute(`aria-disabled`,`true`):i.removeAttribute(`aria-disabled`),r.disabled=!e}),i.addEventListener(`click`,()=>{a()&&e(t,`Published “${a()}”`)})}export{t as mount};