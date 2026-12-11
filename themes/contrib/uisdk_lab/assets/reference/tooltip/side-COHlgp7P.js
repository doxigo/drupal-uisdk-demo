import"../chunks/tooltip-DRWUaR2t.js";var e=[{side:`top`,label:`Top`},{side:`left`,label:`Left`},{side:`right`,label:`Right`},{side:`bottom`,label:`Bottom`}];function t(t){t.innerHTML=`
    <div data-slot="grid">
      ${e.map(({side:e,label:t})=>`
            <ui-tooltip>
              <ui-tooltip-trigger><button>${t}</button></ui-tooltip-trigger>
              <ui-tooltip-content side="${e}">Add to library</ui-tooltip-content>
            </ui-tooltip>
          `).join(``)}
    </div>
  `}export{t as mount};