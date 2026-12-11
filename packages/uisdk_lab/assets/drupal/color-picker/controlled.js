import{a as r}from"../chunks/chunk-M6JXTHZX.js";function u(e){e.hasChildNodes()||(e.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Use Purple</button>
      </div>
      <ui-color-picker aria-label="Theme color" default-value="#0ea5e9">
        <ui-color-picker-area>
          <ui-color-picker-area-thumb></ui-color-picker-area-thumb>
        </ui-color-picker-area>
        <ui-color-picker-slider channel="hue">
          <ui-color-picker-slider-thumb></ui-color-picker-slider-thumb>
        </ui-color-picker-slider>
        <ui-color-picker-input>
          <input aria-label="Hex" />
        </ui-color-picker-input>
      </ui-color-picker>
    </div>
  `);let i=e.querySelector("ui-color-picker");i.addEventListener("valuecommit",o=>{let{value:c,reason:l}=o.detail;r(e,`committed: ${c} (${l})`)}),e.querySelector('[data-slot="controls"] button').addEventListener("click",()=>i.api.setValue("#663399"))}export{u as mount};
