var r=Array.from({length:50},(a,l)=>`v1.2.0-beta.${50-l}`);function e(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-scroll-area as-child>
      <section>
        <ui-scroll-area-viewport as-child aria-label="Releases">
          <article>
            <ui-scroll-area-content>
              <ul>
                ${r.map(l=>`<li>${l}</li>`).join("")}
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
  `)}export{e as mount};
