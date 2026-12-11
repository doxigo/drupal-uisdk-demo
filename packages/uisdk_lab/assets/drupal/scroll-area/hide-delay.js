var e=[{value:0,label:"No delay"},{value:2e3,label:"2000 ms delay"}],o=Array.from({length:20},(a,l)=>`v1.2.0-beta.${50-l}`);function i(a){a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="grid">
      ${e.map(l=>`
            <div data-slot="stack">
              <span data-slot="hint">${l.label}</span>
              <ui-scroll-area type="scroll" scroll-hide-delay="${l.value}">
                <ui-scroll-area-viewport>
                  <ui-scroll-area-content>
                    <ul>
                      ${o.map(r=>`<li>${r}</li>`).join("")}
                    </ul>
                  </ui-scroll-area-content>
                </ui-scroll-area-viewport>
                <ui-scroll-area-scrollbar>
                  <ui-scroll-area-thumb></ui-scroll-area-thumb>
                </ui-scroll-area-scrollbar>
              </ui-scroll-area>
            </div>`).join("")}
    </div>
  `)}export{i as mount};
