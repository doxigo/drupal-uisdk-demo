import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/switch-BUtzRxGL.js";function t(t){t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Toggle</button>
      </div>
      <label data-slot="label">
        Wi-Fi
        <ui-switch default-checked>
          <ui-switch-thumb></ui-switch-thumb>
        </ui-switch>
      </label>
    </div>
  `;let n=t.querySelector(`ui-switch`);t.querySelector(`button`).addEventListener(`click`,()=>n.api.toggle()),n.addEventListener(`checkedchange`,n=>{let{value:r,reason:i}=n.detail;e(t,`${r?`On`:`Off`} (${i})`)})}export{t as mount};