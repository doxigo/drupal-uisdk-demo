import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";function e(e){e.innerHTML=`
    <ui-field>
      <ui-slider default-value="100" min="25" max="400" large-step="25">
        <div data-slot="row">
          <ui-field-label>Zoom</ui-field-label>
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
  `;let t=e.querySelector(`ui-slider`);t.format={style:`unit`,unit:`percent`}}export{e as mount};