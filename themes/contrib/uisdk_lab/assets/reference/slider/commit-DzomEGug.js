import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <ui-field>
      <ui-slider default-value="50">
        <div data-slot="row">
          <ui-field-label>Brightness</ui-field-label>
          <ui-slider-value></ui-slider-value>
        </div>
        <ui-slider-control>
          <ui-slider-track>
            <ui-slider-indicator></ui-slider-indicator>
            <ui-slider-thumb></ui-slider-thumb>
          </ui-slider-track>
        </ui-slider-control>
      </ui-slider>
    </ui-field>
  `,t.querySelector(`ui-slider`).addEventListener(`valuecommit`,n=>{let{value:r,reason:i}=n.detail;e(t,`Saved ${r} (${i})`)})}export{t as mount};