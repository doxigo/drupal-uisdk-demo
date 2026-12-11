var l=["Low","Medium","High"];function u(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-slider default-value="10/20/70" step="10">
        <div data-slot="row">
          <ui-field-label>Alert thresholds</ui-field-label>
          <ui-slider-value></ui-slider-value>
        </div>
        <ui-slider-control>
          <ui-slider-track>
            <ui-slider-indicator></ui-slider-indicator>
            ${l.map(e=>`<ui-slider-thumb aria-label="${e}"></ui-slider-thumb>`).join("")}
          </ui-slider-track>
        </ui-slider-control>
      </ui-slider>
    </ui-field>
  `),i.querySelector("ui-slider").format={style:"unit",unit:"percent"}}export{u as mount};
