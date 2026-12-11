import"../chunks/drawer-BcETLEKq.js";var e=[{side:`top`,label:`Top`,title:`Notifications`,description:`You're all caught up.`},{side:`right`,label:`Right`,title:`Cart`,description:`2 items, $84.00.`},{side:`bottom`,label:`Bottom`,title:`Share`,description:`Send this page to your team.`},{side:`left`,label:`Left`,title:`Menu`,description:`Jump to a section of the docs.`}];function t(t){t.innerHTML=`
    <div data-slot="row">
      ${e.map(({side:e,label:t,title:n,description:r})=>`<ui-drawer side="${e}" ${e===`left`||e===`right`?`prevent-edge-swipe`:``}>
            <ui-drawer-trigger><button>${t}</button></ui-drawer-trigger>
            <ui-drawer-backdrop hidden></ui-drawer-backdrop>
            <ui-drawer-content hidden>
              <div data-slot="stack">
                <ui-drawer-title>${n}</ui-drawer-title>
                <ui-drawer-description>${r}</ui-drawer-description>
              </div>
              <ui-drawer-close><button data-variant="solid">Close</button></ui-drawer-close>
            </ui-drawer-content>
          </ui-drawer>`).join(``)}
    </div>
  `}export{t as mount};