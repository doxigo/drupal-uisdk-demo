import"../chunks/field-hx8J33oV.js";import"../chunks/popover-DJ9z5V6-.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import"../chunks/input-DcMxCt4y.js";import{log as n}from"../shared/log-DJU3a264.js";import"../chunks/checkbox-CDxhCfLY.js";function r(r){r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Open
        </label>
      </div>
      <ui-popover>
        <ui-popover-trigger>
          <button>Set Status</button>
        </ui-popover-trigger>
        <ui-popover-content>
          <ui-popover-title>Set a status</ui-popover-title>
          <ui-popover-description>Your team sees it next to your name.</ui-popover-description>
          <ui-field>
            <ui-field-label>Status</ui-field-label>
            <ui-input>
              <input value="In a meeting" />
            </ui-input>
          </ui-field>
          <div data-slot="row">
            <ui-popover-close>
              <button>Cancel</button>
            </ui-popover-close>
            <ui-popover-close>
              <button data-variant="solid">Save</button>
            </ui-popover-close>
          </div>
        </ui-popover-content>
      </ui-popover>
    </div>
  `;let i=r.querySelector(`[data-slot="controls"]`),a=r.querySelector(`ui-checkbox`),o=r.querySelector(`ui-popover`);a.addEventListener(`checkedchange`,e=>{o.open=e.detail.value===!0}),o.addEventListener(`openchange`,e=>{let{value:t,reason:o,event:s}=e.detail;if(s?.target instanceof Node&&i.contains(s.target)&&o!==`escape-key`)return e.preventDefault();a.checked=t,n(r,`${t?`Opened`:`Closed`} (${o})`)})}export{r as mount};