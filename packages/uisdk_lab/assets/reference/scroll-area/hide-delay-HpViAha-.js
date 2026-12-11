import"../chunks/scroll-area-CnBbkZGn.js";var e=[{value:0,label:`No delay`},{value:2e3,label:`2000 ms delay`}],t=Array.from({length:20},(e,t)=>`v1.2.0-beta.${50-t}`);function n(n){n.innerHTML=`
    <div data-slot="grid">
      ${e.map(e=>`
            <div data-slot="stack">
              <span data-slot="hint">${e.label}</span>
              <ui-scroll-area type="scroll" scroll-hide-delay="${e.value}">
                <ui-scroll-area-viewport>
                  <ui-scroll-area-content>
                    <ul>
                      ${t.map(e=>`<li>${e}</li>`).join(``)}
                    </ul>
                  </ui-scroll-area-content>
                </ui-scroll-area-viewport>
                <ui-scroll-area-scrollbar>
                  <ui-scroll-area-thumb></ui-scroll-area-thumb>
                </ui-scroll-area-scrollbar>
              </ui-scroll-area>
            </div>`).join(``)}
    </div>
  `}export{n as mount};