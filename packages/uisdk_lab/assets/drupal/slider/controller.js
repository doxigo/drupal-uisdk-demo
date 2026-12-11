import{a as u}from"../chunks/chunk-M6JXTHZX.js";function s(t){t.hasChildNodes()||(t.innerHTML=`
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
  `);let l=t.querySelector("ui-slider"),e=l.api,a={mute:()=>e.setValue(0),louder:()=>e.setValue(Number(e.getValue())+10),read:()=>u(t,`Volume is ${e.getValue()}`),focus:()=>e.focus()};t.querySelectorAll("[data-action]").forEach(i=>{i.addEventListener("click",()=>a[i.dataset.action]())}),l.addEventListener("valuechange",i=>{let{value:d,reason:o}=i.detail;u(t,`Volume ${d} (${o})`)})}export{s as mount};
