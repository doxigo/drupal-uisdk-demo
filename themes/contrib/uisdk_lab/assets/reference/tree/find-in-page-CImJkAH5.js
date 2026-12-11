import"../chunks/tree-CUfQVVoU.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";var n=[{value:`planets`,label:`Planets`,children:[{value:`mercury`,label:`Mercury`},{value:`venus`,label:`Venus`},{value:`earth`,label:`Earth`,children:[{value:`moon`,label:`The Moon`}]},{value:`mars`,label:`Mars`,children:[{value:`phobos`,label:`Phobos`},{value:`deimos`,label:`Deimos`}]}]},{value:`dwarf-planets`,label:`Dwarf planets`,children:[{value:`ceres`,label:`Ceres`},{value:`pluto`,label:`Pluto`,children:[{value:`charon`,label:`Charon`}]}]}];function r(n){let i=``;for(let a of n)i+=`
      <ui-tree-item value="${a.value}">
        <ui-tree-item-label>
          ${a.children?`<ui-tree-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-tree-item-indicator>`:``}
          ${a.label}
        </ui-tree-item-label>
        ${a.children?`<ui-tree-group>${r(a.children)}</ui-tree-group>`:``}
      </ui-tree-item>`;return i}function i(e){e.innerHTML=`
    <ui-tree aria-label="Solar system" hidden-until-found>
      ${r(n)}
    </ui-tree>
  `,e.querySelector(`ui-tree`).items=n}export{i as mount};