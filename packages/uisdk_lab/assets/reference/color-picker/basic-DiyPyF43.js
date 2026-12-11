import{n as e,t}from"../chunks/color-picker-hLtap4YB.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";import{t as r}from"../chunks/pipette-DBwcwltG.js";var i=[{label:`Hex`,value:`hex`},{label:`RGB`,value:`srgb`},{label:`HSL`,value:`hsl`},{label:`OKLCH`,value:`oklch`}],a=[`#ef4444`,`#f97316`,`#eab308`,`#22c55e`,`#0ea5e9`,`#6366f1`,`#a855f7`,`#ec4899`];function o(o){o.innerHTML=`
    <ui-color-picker aria-label="Brand color" format="hex" default-value="#0ea5e9">
      <ui-color-picker-area>
        <ui-color-picker-area-thumb></ui-color-picker-area-thumb>
      </ui-color-picker-area>
      <div data-slot="row">
        <ui-color-picker-eye-dropper>
          <button aria-label="Pick from screen">${n(r,{"aria-hidden":`true`}).outerHTML}</button>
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
          ${i.map(e=>`<option value="${e.value}">${e.label}</option>`).join(``)}
        </select>
        <ui-color-picker-input>
          <input aria-label="Color" />
        </ui-color-picker-input>
      </div>
      <ui-color-picker-swatches aria-label="Presets">
        ${a.map(e=>`<ui-color-picker-swatch-item value="${e}"></ui-color-picker-swatch-item>`).join(``)}
      </ui-color-picker-swatches>
    </ui-color-picker>
  `;let s=o.querySelector(`ui-color-picker`);o.querySelector(`select`).addEventListener(`change`,n=>{let r=n.currentTarget.value;s.setAttribute(`format`,r),s.value=e(t(s.value),r)})}export{o as mount};