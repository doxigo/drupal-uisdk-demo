import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="mute">Mute</button>
        <button type="button" data-action="louder">Louder</button>
        <button type="button" data-action="read">Read</button>
        <button type="button" data-action="focus">Focus</button>
      </div>
      <ui-field>
        <ui-slider default-value="40">
          <div data-slot="row">
            <ui-field-label>Volume</ui-field-label>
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
    </div>
  `;let n=t.querySelector(`ui-slider`),r=n.api,i={mute:()=>r.setValue(0),louder:()=>r.setValue(Number(r.getValue())+10),read:()=>e(t,`Volume is ${r.getValue()}`),focus:()=>r.focus()};t.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>i[e.dataset.action]())}),n.addEventListener(`valuechange`,n=>{let{value:r,reason:i}=n.detail;e(t,`Volume ${r} (${i})`)})}export{t as mount};