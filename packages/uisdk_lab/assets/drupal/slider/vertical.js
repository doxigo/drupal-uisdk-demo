var e=[{label:"Bass",value:50},{label:"Treble",value:25}];function u(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="row">
      ${e.map(l=>`
            <ui-field>
              <ui-slider orientation="vertical" default-value="${l.value}">
                <ui-slider-control>
                  <ui-slider-track>
                    <ui-slider-indicator></ui-slider-indicator>
                    <ui-slider-thumb></ui-slider-thumb>
                  </ui-slider-track>
                </ui-slider-control>
              </ui-slider>
              <ui-field-label>${l.label}</ui-field-label>
            </ui-field>
          `).join("")}
    </div>
  `)}export{u as mount};
