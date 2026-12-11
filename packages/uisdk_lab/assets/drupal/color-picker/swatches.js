import{Z as i,a as r}from"../chunks/chunk-V4LHUZ3D.js";var o=["#ef4444","#f97316","#eab308","#22c55e","#0ea5e9","#6366f1","#a855f7","#ec4899"];function l(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-color-picker aria-label="Label color" space="srgb" format="hex" default-value="#0ea5e9">
      <ui-color-picker-swatches aria-label="Presets">
        ${o.map(c=>`<ui-color-picker-swatch-item value="${c}"></ui-color-picker-swatch-item>`).join("")}
      </ui-color-picker-swatches>
      <div data-slot="row">
        <ui-color-picker-channel-input channel="red"></ui-color-picker-channel-input>
        <ui-color-picker-channel-input channel="green"></ui-color-picker-channel-input>
        <ui-color-picker-channel-input channel="blue"></ui-color-picker-channel-input>
        <ui-color-picker-eye-dropper>
          <button aria-label="Pick from screen">${r(i,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-color-picker-eye-dropper>
      </div>
    </ui-color-picker>
  `)}export{l as mount};
