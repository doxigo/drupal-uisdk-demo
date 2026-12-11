import"../chunks/scroll-area-CnBbkZGn.js";var e=[`hover`,`scroll`,`auto`,`always`],t=Array.from({length:20},(e,t)=>`v1.2.0-beta.${50-t}`);function n(n){n.innerHTML=`
    <div data-slot="grid">
      ${e.map(e=>`
            <div data-slot="stack">
              <code>type="${e}"</code>
              <ui-scroll-area type="${e}">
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