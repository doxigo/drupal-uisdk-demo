import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";function e(e){e.innerHTML=`
    <ui-field>
      <ui-slider default-value="25/50" step="5">
        <div data-slot="row">
          <ui-field-label>Price</ui-field-label>
          <ui-slider-value></ui-slider-value>
        </div>
        <ui-slider-control>
          <ui-slider-track>
            <ui-slider-indicator></ui-slider-indicator>
            <ui-slider-thumb aria-label="Minimum price"></ui-slider-thumb>
            <ui-slider-thumb aria-label="Maximum price"></ui-slider-thumb>
          </ui-slider-track>
        </ui-slider-control>
      </ui-slider>
    </ui-field>
  `;let t=e.querySelector(`ui-slider`);t.format={style:`currency`,currency:`USD`,maximumFractionDigits:0}}export{e as mount};