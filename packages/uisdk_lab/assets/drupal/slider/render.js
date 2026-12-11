function d(e){e.hasChildNodes()||(e.innerHTML=`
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
  `);let l=e.querySelector("ui-slider"),t=e.querySelector("ui-slider-value"),u=e.querySelector('[data-slot="output"]');l.addEventListener("valuechange",i=>{t.textContent=`${i.detail.value}%`,u.textContent=String(i.detail.value)})}export{d as mount};
