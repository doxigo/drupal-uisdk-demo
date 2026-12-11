import"../chunks/toggle-B8e01pTE.js";import"../chunks/toolbar-Bc3Fb2H9.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/pencil-omwDPJMA.js";import{t as n}from"../chunks/trash-CGsQOX3d.js";import{log as r}from"../shared/log-DJU3a264.js";var i=[{value:`select`,label:`Select`,icon:[[`path`,{d:`M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z`}]]},{value:`draw`,label:`Draw`,icon:t},{value:`shape`,label:`Shape`,icon:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}]]},{value:`text`,label:`Text`,icon:[[`path`,{d:`M12 4v16`}],[`path`,{d:`M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2`}],[`path`,{d:`M9 20h6`}]]}];function a(t){t.innerHTML=`
    <ui-toolbar orientation="vertical" aria-label="Canvas">
      <ui-toggle-group default-value="select" deselectable="false" orientation="vertical" aria-label="Tool">
        ${i.map(t=>`
              <ui-toggle value="${t.value}">
                <button aria-label="${t.label}">
                  <ui-toggle-icon>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-toggle-icon>
                </button>
              </ui-toggle>
            `).join(``)}
      </ui-toggle-group>
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toolbar-button>
        <button aria-label="Delete">
          ${e(n,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-toolbar-button>
    </ui-toolbar>
  `,t.querySelector(`ui-toggle-group`).addEventListener(`valuechange`,e=>{let[n]=e.detail.value;r(t,`${i.find(e=>e.value===n)?.label} tool`)}),t.querySelector(`[aria-label="Delete"]`).addEventListener(`click`,()=>r(t,`Deleted selection`))}export{a as mount};