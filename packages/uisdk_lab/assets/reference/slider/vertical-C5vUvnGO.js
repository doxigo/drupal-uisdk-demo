import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";var e=[{label:`Bass`,value:50},{label:`Treble`,value:25}];function t(t){t.innerHTML=`
    <div data-slot="row">
      ${e.map(e=>`
            <ui-field>
              <ui-slider orientation="vertical" default-value="${e.value}">
                <ui-slider-control>
                  <ui-slider-track>
                    <ui-slider-indicator></ui-slider-indicator>
                    <ui-slider-thumb></ui-slider-thumb>
                  </ui-slider-track>
                </ui-slider-control>
              </ui-slider>
              <ui-field-label>${e.label}</ui-field-label>
            </ui-field>
          `).join(``)}
    </div>
  `}export{t as mount};