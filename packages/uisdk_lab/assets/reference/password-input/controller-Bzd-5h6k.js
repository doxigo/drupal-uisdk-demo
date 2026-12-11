import"../chunks/field-hx8J33oV.js";import{n as e,t}from"../chunks/password-input-BfOUeOm_.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";import{log as r}from"../shared/log-DJU3a264.js";function i(i){i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="suggest">Suggest</button>
        <button type="button" data-action="toggle">Toggle</button>
        <button type="button" data-action="clear">Clear</button>
        <button type="button" data-action="read">Read</button>
        <button type="button" data-action="focus">Focus</button>
      </div>
      <ui-field>
        <ui-field-label>New password</ui-field-label>
        <ui-password-input name="new-password">
          <input autocomplete="new-password" />
          <ui-password-input-toggle>
            <button aria-label="Show password">
              ${n(t,{"aria-hidden":`true`}).outerHTML}
              ${n(e,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-password-input-toggle>
        </ui-password-input>
      </ui-field>
    </div>
  `;let a=i.querySelector(`ui-password-input`).api,o={suggest:()=>{a.setValue(`plum-kettle-orbit-42`),a.setVisible(!0)},toggle:()=>a.toggleVisible(),clear:()=>a.clear(),read:()=>r(i,`${a.getValue().length} characters, ${a.isVisible()?`shown`:`hidden`}`),focus:()=>a.focus()};i.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>o[e.dataset.action]())})}export{i as mount};