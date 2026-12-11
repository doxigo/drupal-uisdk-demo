import{a as n}from"../chunks/chunk-M6JXTHZX.js";function d(e){e.hasChildNodes()||(e.innerHTML=`
    <div>
      <div data-slot="controls">
        <button type="button">Show Month</button>
      </div>
      <ui-segmented-control aria-label="Range" default-value="week">
        <ui-segmented-control-indicator></ui-segmented-control-indicator>
        <ui-segmented-control-item value="day">Day</ui-segmented-control-item>
        <ui-segmented-control-item value="week">Week</ui-segmented-control-item>
        <ui-segmented-control-item value="month">Month</ui-segmented-control-item>
      </ui-segmented-control>
    </div>
  `);let t=e.querySelector("ui-segmented-control");t.addEventListener("valuechange",o=>{let{value:i,reason:l}=o.detail;n(e,`value: ${i} (${l})`)}),e.querySelector('[data-slot="controls"] button').addEventListener("click",()=>t.api.setValue("month"))}export{d as mount};
