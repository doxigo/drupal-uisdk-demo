var a=[{label:"Budget",defaultValue:40,max:100,step:1,format:{style:"currency",currency:"USD",maximumFractionDigits:0}},{label:"Opacity",defaultValue:.6,max:1,step:.01,format:{style:"percent"}},{label:"Weight",defaultValue:20,max:50,step:.5,format:{style:"unit",unit:"kilogram"}},{label:"Duration",defaultValue:90,max:600,step:15,format:l=>`${Math.floor(l/60)} min ${l%60} s`},{label:"Preis",defaultValue:40,max:100,step:1,format:{style:"currency",currency:"EUR"},locale:"de-DE"}];function t(l){l.hasChildNodes()||(l.innerHTML=`
    <div data-slot="stack">
      ${a.map(e=>`
            <ui-field>
              <ui-slider
                default-value="${e.defaultValue}"
                max="${e.max}"
                step="${e.step}"${"locale"in e?` locale="${e.locale}"`:""}
              >
                <div data-slot="row">
                  <ui-field-label>${e.label}</ui-field-label>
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
          `).join("")}
    </div>
  `),l.querySelectorAll("ui-slider").forEach((e,i)=>{e.format=a[i].format})}export{t as mount};
