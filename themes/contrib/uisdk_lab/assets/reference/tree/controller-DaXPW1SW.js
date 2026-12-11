import"../chunks/tree-CUfQVVoU.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";var n=[{value:`account`,label:`Account`,children:[{value:`profile`,label:`Profile`},{value:`security`,label:`Security`,children:[{value:`password`,label:`Password`},{value:`two-factor`,label:`Two-factor authentication`}]}]},{value:`workspace`,label:`Workspace`,children:[{value:`members`,label:`Members`},{value:`billing`,label:`Billing`}]}];function r(n){let i=``;for(let a of n)i+=`
      <ui-tree-item value="${a.value}">
        <ui-tree-item-label>
          ${a.children?`<ui-tree-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-tree-item-indicator>`:``}
          ${a.label}
        </ui-tree-item-label>
        ${a.children?`<ui-tree-group>${r(a.children)}</ui-tree-group>`:``}
      </ui-tree-item>`;return i}function i(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Expand All</button>
        <button type="button">Collapse All</button>
        <button type="button">Find Two-Factor</button>
      </div>
      <ui-tree aria-label="Settings">
        ${r(n)}
      </ui-tree>
    </div>
  `;let t=e.querySelector(`ui-tree`),[i,a,o]=e.querySelectorAll(`button`);t.items=n,i.addEventListener(`click`,()=>t.api.expandAll()),a.addEventListener(`click`,()=>t.api.collapseAll()),o.addEventListener(`click`,()=>{t.api.setValue(`two-factor`),t.api.reveal(`two-factor`)})}export{i as mount};