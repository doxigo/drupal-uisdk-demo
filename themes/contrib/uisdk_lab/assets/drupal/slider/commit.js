import{a as e}from"../chunks/chunk-M6JXTHZX.js";function s(i){i.hasChildNodes()||(i.innerHTML=`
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
  `),i.querySelector("ui-slider").addEventListener("valuecommit",l=>{let{value:d,reason:u}=l.detail;e(i,`Saved ${d} (${u})`)})}export{s as mount};
