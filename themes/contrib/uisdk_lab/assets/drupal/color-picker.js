import{a as c,b as t}from"./chunks/chunk-3T5ZIO57.js";import"./chunks/chunk-KITQN7FH.js";import"./chunks/chunk-XQ5OPAMS.js";import"./chunks/chunk-HCBECTZ3.js";import"./chunks/chunk-AWMS2VAZ.js";import"./chunks/chunk-EY4UNVZD.js";import{Z as a,a as i}from"./chunks/chunk-V4LHUZ3D.js";var u=[{label:"Hex",value:"hex"},{label:"RGB",value:"srgb"},{label:"HSL",value:"hsl"},{label:"OKLCH",value:"oklch"}],p=["#ef4444","#f97316","#eab308","#22c55e","#0ea5e9","#6366f1","#a855f7","#ec4899"];function k(r){r.hasChildNodes()||(r.innerHTML=`
    <ui-color-picker aria-label="Brand color" format="hex" default-value="#0ea5e9">
      <ui-color-picker-area>
        <ui-color-picker-area-thumb></ui-color-picker-area-thumb>
      </ui-color-picker-area>
      <div data-slot="row">
        <ui-color-picker-eye-dropper>
          <button aria-label="Pick from screen">${i(a,{"aria-hidden":"true"}).outerHTML}</button>
        </ui-color-picker-eye-dropper>
        <div data-slot="color-picker-sliders">
          <ui-color-picker-slider channel="hue">
            <ui-color-picker-slider-thumb></ui-color-picker-slider-thumb>
          </ui-color-picker-slider>
          <ui-color-picker-slider channel="alpha">
            <ui-color-picker-slider-thumb></ui-color-picker-slider-thumb>
          </ui-color-picker-slider>
        </div>
        <ui-color-picker-swatch></ui-color-picker-swatch>
      </div>
      <div data-slot="row">
        <select aria-label="Format">
          ${u.map(e=>`<option value="${e.value}">${e.label}</option>`).join("")}
        </select>
        <ui-color-picker-input>
          <input aria-label="Color" />
        </ui-color-picker-input>
      </div>
      <ui-color-picker-swatches aria-label="Presets">
        ${p.map(e=>`<ui-color-picker-swatch-item value="${e}"></ui-color-picker-swatch-item>`).join("")}
      </ui-color-picker-swatches>
    </ui-color-picker>
  `);let o=r.querySelector("ui-color-picker");r.querySelector("select").addEventListener("change",e=>{let l=e.currentTarget.value;o.setAttribute("format",l),o.value=c(t(o.value),l)})}export{k as mount};
