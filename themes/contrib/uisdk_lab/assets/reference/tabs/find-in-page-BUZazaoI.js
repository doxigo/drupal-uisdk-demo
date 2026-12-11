import"../chunks/tabs-BSA9NoU8.js";var e=[{value:`shipping`,label:`Shipping`,text:`Orders leave our warehouse within two working days. Express delivery arrives the next morning.`},{value:`returns`,label:`Returns`,text:`Send anything back within 30 days. Opened electronics carry a restocking fee of 10 percent.`},{value:`warranty`,label:`Warranty`,text:`Every product has a two-year warranty. Batteries are covered for one year from delivery.`}];function t(t){t.innerHTML=`
    <ui-tabs default-value="shipping" hidden-until-found>
      <ui-tabs-list aria-label="Policies">
        ${e.map(e=>`
              <ui-tabs-tab value="${e.value}">
                <button type="button">${e.label}</button>
              </ui-tabs-tab>`).join(``)}
      </ui-tabs-list>
      ${e.map((e,t)=>`<ui-tabs-panel value="${e.value}"${t>0?` hidden="until-found"`:``}>${e.text}</ui-tabs-panel>`).join(``)}
    </ui-tabs>
  `}export{t as mount};