import"../chunks/field-hx8J33oV.js";import"../chunks/color-picker-hLtap4YB.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Brand color</ui-field-label>
        <ui-color-picker name="brand" default-value="#f97316">
          <ui-color-picker-area>
            <ui-color-picker-area-thumb></ui-color-picker-area-thumb>
          </ui-color-picker-area>
          <div data-slot="row">
            <ui-color-picker-swatch></ui-color-picker-swatch>
            <ui-color-picker-slider channel="hue">
              <ui-color-picker-slider-thumb></ui-color-picker-slider-thumb>
            </ui-color-picker-slider>
          </div>
        </ui-color-picker>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Save</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `;let n=t.querySelector(`form`);n.addEventListener(`submit`,r=>{r.preventDefault(),e(t,`Submitted brand=${new FormData(n).get(`brand`)}`)})}export{t as mount};