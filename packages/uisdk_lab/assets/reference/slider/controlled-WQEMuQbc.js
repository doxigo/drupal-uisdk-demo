import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Reset</button>
      </div>
      <ui-field>
        <ui-slider default-value="0.3/0.7" min="0" max="1" step="0.1">
          <div data-slot="row">
            <ui-field-label>Temperature</ui-field-label>
            <ui-slider-value></ui-slider-value>
          </div>
          <ui-slider-control>
            <ui-slider-track>
              <ui-slider-indicator></ui-slider-indicator>
              <ui-slider-thumb aria-label="Minimum temperature"></ui-slider-thumb>
              <ui-slider-thumb aria-label="Maximum temperature"></ui-slider-thumb>
            </ui-slider-track>
          </ui-slider-control>
        </ui-slider>
      </ui-field>
    </div>
  `;let n=t.querySelector(`ui-slider`);n.addEventListener(`valuechange`,n=>{let{value:r,reason:i}=n.detail;e(t,`${[r].flat().join(` – `)} (${i})`)}),t.querySelector(`button`).addEventListener(`click`,()=>n.value=[.3,.7])}export{t as mount};