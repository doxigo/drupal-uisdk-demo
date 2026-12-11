import"../chunks/tree-CUfQVVoU.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{value:`frontend`,label:`Frontend`,children:[{value:`react`,label:`React`},{value:`vue`,label:`Vue`},{value:`svelte`,label:`Svelte`}]},{value:`backend`,label:`Backend`,children:[{value:`node`,label:`Node`},{value:`databases`,label:`Databases`,children:[{value:`postgres`,label:`Postgres`},{value:`sqlite`,label:`SQLite`}]}]}];function i(n){let r=``;for(let a of n)r+=`
      <ui-tree-item value="${a.value}">
        <ui-tree-item-label>
          ${a.children?`<ui-tree-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-tree-item-indicator>`:``}
          <ui-tree-item-checkbox></ui-tree-item-checkbox>
          ${a.label}
        </ui-tree-item-label>
        ${a.children?`<ui-tree-group>${i(a.children)}</ui-tree-group>`:``}
      </ui-tree-item>`;return r}function a(e){e.innerHTML=`
    <ui-tree aria-label="Stack" checkable mode="none" check-strategy="trunk" default-checked="react,postgres" default-expanded="frontend,backend,databases">
      ${i(r)}
    </ui-tree>
  `;let t=e.querySelector(`ui-tree`);t.items=r,t.addEventListener(`checkedchange`,t=>{n(e,`Checked ${t.detail.value.join(`, `)||`nothing`}`)})}export{a as mount};