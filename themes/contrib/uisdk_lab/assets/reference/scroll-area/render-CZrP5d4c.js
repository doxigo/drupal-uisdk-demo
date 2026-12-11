import"../chunks/scroll-area-CnBbkZGn.js";var e=Array.from({length:50},(e,t)=>`v1.2.0-beta.${50-t}`);function t(t){t.innerHTML=`
    <ui-scroll-area as-child>
      <section>
        <ui-scroll-area-viewport as-child aria-label="Releases">
          <article>
            <ui-scroll-area-content>
              <ul>
                ${e.map(e=>`<li>${e}</li>`).join(``)}
              </ul>
            </ui-scroll-area-content>
          </article>
        </ui-scroll-area-viewport>
        <p data-slot="hint" aria-hidden="true">
          <span data-show="start">Scroll for older releases</span>
          <span data-show="more">More releases below</span>
        </p>
        <ui-scroll-area-scrollbar>
          <ui-scroll-area-thumb></ui-scroll-area-thumb>
        </ui-scroll-area-scrollbar>
      </section>
    </ui-scroll-area>
  `}export{t as mount};