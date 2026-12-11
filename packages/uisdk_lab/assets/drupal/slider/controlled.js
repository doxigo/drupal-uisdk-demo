import{a as l}from"../chunks/chunk-M6JXTHZX.js";function a(i){i.hasChildNodes()||(i.innerHTML=`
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
  `);let e=i.querySelector("ui-slider");e.addEventListener("valuechange",t=>{let{value:u,reason:d}=t.detail;l(i,`${[u].flat().join(" \u2013 ")} (${d})`)}),i.querySelector("button").addEventListener("click",()=>e.value=[.3,.7])}export{a as mount};
