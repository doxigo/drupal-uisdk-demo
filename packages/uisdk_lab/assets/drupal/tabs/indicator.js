var s=[{value:"horizontal",label:"Horizontal"},{value:"vertical",label:"Vertical"}];function u(a){a.hasChildNodes()||(a.innerHTML=`
    <div>
      <div data-slot="controls" role="group" aria-label="Orientation">
        ${s.map(t=>`
              <button type="button" data-size="sm" value="${t.value}" aria-pressed="${t.value==="horizontal"}">
                ${t.label}
              </button>`).join("")}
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
  `);let e=a.querySelector("ui-tabs"),o=a.querySelectorAll('[data-slot="controls"] button');for(let t of o)t.addEventListener("click",()=>{e.setAttribute("orientation",t.value);for(let i of o)i.setAttribute("aria-pressed",String(i===t))})}export{u as mount};
