import"../chunks/toggle-B8e01pTE.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{n as t,r as n,t as r}from"../chunks/text-align-start-DE2BrLKb.js";var i=[{value:`start`,label:`Align start`,icon:r,mirror:!0},{value:`center`,label:`Align center`,icon:n,mirror:!1},{value:`end`,label:`Align end`,icon:t,mirror:!0}];function a(t){t.innerHTML=`
    <ui-toggle-group default-value="start" deselectable="false" aria-label="Text alignment">
      ${i.map(t=>`
            <ui-toggle value="${t.value}">
              <button aria-label="${t.label}">
                <ui-toggle-icon${t.mirror?` mirror`:``}>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-toggle-icon>
              </button>
            </ui-toggle>
          `).join(``)}
    </ui-toggle-group>
  `}export{a as mount};