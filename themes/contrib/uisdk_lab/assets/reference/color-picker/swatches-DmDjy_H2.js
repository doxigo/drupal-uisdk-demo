import"../chunks/color-picker-hLtap4YB.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/pipette-DBwcwltG.js";var n=[`#ef4444`,`#f97316`,`#eab308`,`#22c55e`,`#0ea5e9`,`#6366f1`,`#a855f7`,`#ec4899`];function r(r){r.innerHTML=`
    <ui-color-picker aria-label="Label color" space="srgb" format="hex" default-value="#0ea5e9">
      <ui-color-picker-swatches aria-label="Presets">
        ${n.map(e=>`<ui-color-picker-swatch-item value="${e}"></ui-color-picker-swatch-item>`).join(``)}
      </ui-color-picker-swatches>
      <div data-slot="row">
        <ui-color-picker-channel-input channel="red"></ui-color-picker-channel-input>
        <ui-color-picker-channel-input channel="green"></ui-color-picker-channel-input>
        <ui-color-picker-channel-input channel="blue"></ui-color-picker-channel-input>
        <ui-color-picker-eye-dropper>
          <button aria-label="Pick from screen">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
        </ui-color-picker-eye-dropper>
      </div>
    </ui-color-picker>
  `}export{r as mount};