import"../chunks/tree-CUfQVVoU.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import"../chunks/switch-BUtzRxGL.js";var n=[{value:`plans`,label:`Plans`,children:[{value:`free`,label:`Free`},{value:`pro`,label:`Pro`},{value:`enterprise`,label:`Enterprise`,disabled:!0}]},{value:`legacy`,label:`Legacy plans`,disabled:!0,children:[{value:`starter`,label:`Starter`}]},{value:`custom`,label:`Custom`}];function r(n){let i=``;for(let a of n)i+=`
      <ui-tree-item value="${a.value}"${a.disabled?` disabled`:``}>
        <ui-tree-item-label>
          ${a.children?`<ui-tree-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-tree-item-indicator>`:``}
          ${a.label}
        </ui-tree-item-label>
        ${a.children?`<ui-tree-group>${r(a.children)}</ui-tree-group>`:``}
      </ui-tree-item>`;return i}function i(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-switch default-checked>
            <ui-switch-thumb></ui-switch-thumb>
          </ui-switch>
          Focusable when disabled
        </label>
      </div>
      <ui-tree aria-label="Plans" default-expanded="plans">
        ${r(n)}
      </ui-tree>
    </div>
  `;let t=e.querySelector(`ui-tree`);t.items=n,e.querySelector(`ui-switch`).addEventListener(`checkedchange`,e=>{t.setAttribute(`focusable-when-disabled`,String(e.detail.value))})}export{i as mount};