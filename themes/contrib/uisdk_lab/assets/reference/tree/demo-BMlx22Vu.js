import"../chunks/tree-CUfQVVoU.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import{t as n}from"../chunks/file-CvpVdIB5.js";import{t as r}from"../chunks/folder-Drr6byxG.js";var i=[[`path`,{d:`m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2`}]],a=[{value:`app`,label:`app`,children:[{value:`app/layout.tsx`,label:`layout.tsx`},{value:`app/page.tsx`,label:`page.tsx`},{value:`app/settings`,label:`settings`,children:[{value:`app/settings/page.tsx`,label:`page.tsx`}]}]},{value:`components`,label:`components`,children:[{value:`components/button.tsx`,label:`button.tsx`},{value:`components/card.tsx`,label:`card.tsx`}]},{value:`components.json`,label:`components.json`},{value:`package.json`,label:`package.json`},{value:`README.md`,label:`README.md`}],o=t=>e(t,{"aria-hidden":`true`}).outerHTML;function s(e){let a=``;for(let c of e)a+=`
      <ui-tree-item value="${c.value}">
        <ui-tree-item-label>
          ${c.children?`<ui-tree-item-indicator>${o(t)}</ui-tree-item-indicator>
                ${o(r)}
                ${o(i)}`:o(n)}
          <span>${c.label}</span>
        </ui-tree-item-label>
        ${c.children?`<ui-tree-group>${s(c.children)}</ui-tree-group>`:``}
      </ui-tree-item>`;return a}function c(e){e.innerHTML=`
    <ui-tree aria-label="Files" default-expanded="app" default-value="app/page.tsx">
      ${s(a)}
    </ui-tree>
  `}export{c as mount};