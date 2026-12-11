import"../chunks/tabs-BSA9NoU8.js";var e=[{value:`horizontal`,label:`Horizontal`},{value:`vertical`,label:`Vertical`}];function t(t){t.innerHTML=`
    <div>
      <div data-slot="controls" role="group" aria-label="Orientation">
        ${e.map(e=>`
              <button type="button" data-size="sm" value="${e.value}" aria-pressed="${e.value===`horizontal`}">
                ${e.label}
              </button>`).join(``)}
      </div>
      <ui-tabs default-value="music" orientation="horizontal">
        <ui-tabs-list aria-label="Library">
          <ui-tabs-tab value="music">
            <button type="button">Music</button>
          </ui-tabs-tab>
          <ui-tabs-tab value="podcasts">
            <button type="button">Podcasts</button>
          </ui-tabs-tab>
          <ui-tabs-tab value="audiobooks">
            <button type="button">Audiobooks</button>
          </ui-tabs-tab>
          <ui-tabs-indicator></ui-tabs-indicator>
        </ui-tabs-list>
        <ui-tabs-panel value="music">312 songs in 24 albums, synced to this device.</ui-tabs-panel>
        <ui-tabs-panel value="podcasts">8 shows you follow, with 3 new episodes.</ui-tabs-panel>
        <ui-tabs-panel value="audiobooks">2 books in progress, 6 hours left in total.</ui-tabs-panel>
      </ui-tabs>
    </div>
  `;let n=t.querySelector(`ui-tabs`),r=t.querySelectorAll(`[data-slot="controls"] button`);for(let e of r)e.addEventListener(`click`,()=>{n.setAttribute(`orientation`,e.value);for(let t of r)t.setAttribute(`aria-pressed`,String(t===e))})}export{t as mount};