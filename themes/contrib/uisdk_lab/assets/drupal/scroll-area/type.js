var o=["hover","scroll","auto","always"],e=Array.from({length:20},(l,a)=>`v1.2.0-beta.${50-a}`);function i(l){l.hasChildNodes()||(l.innerHTML=`
    <div data-slot="grid">
      ${o.map(a=>`
            <div data-slot="stack">
              <code>type="${a}"</code>
              <ui-scroll-area type="${a}">
                <ui-scroll-area-viewport>
                  <ui-scroll-area-content>
                    <ul>
                      ${e.map(r=>`<li>${r}</li>`).join("")}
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
