import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";var e=e=>`${Math.floor(e/60)}:${String(e%60).padStart(2,`0`)}`;function t(t){t.innerHTML=`
    <ui-field>
      <ui-slider
        default-value="540/1020"
        min="0"
        max="1440"
        step="15"
        min-steps-between-thumbs="16"
      >
        <div data-slot="row">
          <ui-field-label>Opening hours</ui-field-label>
          <ui-slider-value></ui-slider-value>
        </div>
        <ui-slider-control>
          <ui-slider-track>
            <ui-slider-indicator></ui-slider-indicator>
            <ui-slider-thumb aria-label="Opens"></ui-slider-thumb>
            <ui-slider-thumb aria-label="Closes"></ui-slider-thumb>
          </ui-slider-track>
        </ui-slider-control>
      </ui-slider>
    </ui-field>
  `;let n=t.querySelector(`ui-slider`);n.format=e}export{t as mount};