import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";var e=[`Low`,`Medium`,`High`];function t(t){t.innerHTML=`
    <ui-field>
      <ui-slider default-value="10/20/70" step="10">
        <div data-slot="row">
          <ui-field-label>Alert thresholds</ui-field-label>
          <ui-slider-value></ui-slider-value>
        </div>
        <ui-slider-control>
          <ui-slider-track>
            <ui-slider-indicator></ui-slider-indicator>
            ${e.map(e=>`<ui-slider-thumb aria-label="${e}"></ui-slider-thumb>`).join(``)}
          </ui-slider-track>
        </ui-slider-control>
      </ui-slider>
    </ui-field>
  `,t.querySelector(`ui-slider`).format={style:`unit`,unit:`percent`}}export{t as mount};