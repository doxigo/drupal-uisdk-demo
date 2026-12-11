import"../chunks/segmented-control-BES7dYln.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Show Month</button>
      </div>
      <ui-segmented-control aria-label="Range" default-value="week">
        <ui-segmented-control-indicator></ui-segmented-control-indicator>
        <ui-segmented-control-item value="day">Day</ui-segmented-control-item>
        <ui-segmented-control-item value="week">Week</ui-segmented-control-item>
        <ui-segmented-control-item value="month">Month</ui-segmented-control-item>
      </ui-segmented-control>
    </div>
  `;let n=t.querySelector(`ui-segmented-control`);n.addEventListener(`valuechange`,n=>{let{value:r,reason:i}=n.detail;e(t,`value: ${r} (${i})`)}),t.querySelector(`[data-slot="controls"] button`).addEventListener(`click`,()=>n.api.setValue(`month`))}export{t as mount};