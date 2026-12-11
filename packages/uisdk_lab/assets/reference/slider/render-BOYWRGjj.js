import"../chunks/field-hx8J33oV.js";import"../chunks/slider-BAB8H-Xj.js";function e(e){e.innerHTML=`
    <ui-field>
      <ui-slider default-value="60">
        <div data-slot="row">
          <ui-field-label>Brightness</ui-field-label>
          <ui-slider-value>60%</ui-slider-value>
        </div>
        <ui-slider-control>
          <ui-slider-track>
            <ui-slider-indicator></ui-slider-indicator>
            <ui-slider-thumb><span data-slot="output">60</span></ui-slider-thumb>
          </ui-slider-track>
        </ui-slider-control>
      </ui-slider>
    </ui-field>
  `;let t=e.querySelector(`ui-slider`),n=e.querySelector(`ui-slider-value`),r=e.querySelector(`[data-slot="output"]`);t.addEventListener(`valuechange`,e=>{n.textContent=`${e.detail.value}%`,r.textContent=String(e.detail.value)})}export{e as mount};