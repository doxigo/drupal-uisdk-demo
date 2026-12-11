import"../chunks/color-picker-hLtap4YB.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Use Purple</button>
      </div>
      <ui-color-picker aria-label="Theme color" default-value="#0ea5e9">
        <ui-color-picker-area>
          <ui-color-picker-area-thumb></ui-color-picker-area-thumb>
        </ui-color-picker-area>
        <ui-color-picker-slider channel="hue">
          <ui-color-picker-slider-thumb></ui-color-picker-slider-thumb>
        </ui-color-picker-slider>
        <ui-color-picker-input>
          <input aria-label="Hex" />
        </ui-color-picker-input>
      </ui-color-picker>
    </div>
  `;let n=t.querySelector(`ui-color-picker`);n.addEventListener(`valuecommit`,n=>{let{value:r,reason:i}=n.detail;e(t,`committed: ${r} (${i})`)}),t.querySelector(`[data-slot="controls"] button`).addEventListener(`click`,()=>n.api.setValue(`#663399`))}export{t as mount};