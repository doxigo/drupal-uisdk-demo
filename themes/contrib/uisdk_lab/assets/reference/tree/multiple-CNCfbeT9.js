import"../chunks/tree-CUfQVVoU.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{value:`inbox`,label:`Inbox`,children:[{value:`updates`,label:`Updates`},{value:`forums`,label:`Forums`},{value:`promotions`,label:`Promotions`}]},{value:`projects`,label:`Projects`,children:[{value:`website`,label:`Website`},{value:`mobile`,label:`Mobile app`}]},{value:`archive`,label:`Archive`},{value:`trash`,label:`Trash`}];function i(n){let r=``;for(let a of n)r+=`
      <ui-tree-item value="${a.value}">
        <ui-tree-item-label>
          ${a.children?`<ui-tree-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-tree-item-indicator>`:``}
          ${a.label}
        </ui-tree-item-label>
        ${a.children?`<ui-tree-group>${i(a.children)}</ui-tree-group>`:``}
      </ui-tree-item>`;return r}function a(e){e.innerHTML=`
    <ui-tree aria-label="Folders" mode="multiple" default-value="updates,website" expand-on-press="false" default-expanded="inbox,projects">
      ${i(r)}
    </ui-tree>
  `;let t=e.querySelector(`ui-tree`);t.items=r,t.addEventListener(`valuechange`,t=>{let r=t.detail.value;n(e,`${r.length} selected: ${r.join(`, `)}`)})}export{a as mount};