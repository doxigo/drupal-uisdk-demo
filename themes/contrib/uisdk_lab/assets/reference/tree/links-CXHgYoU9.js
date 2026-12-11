import"../chunks/tree-CUfQVVoU.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";var n=[{value:`getting-started`,label:`Getting started`,children:[{value:`introduction`,label:`Introduction`,href:`#introduction`},{value:`installation`,label:`Installation`,href:`#installation`}]},{value:`components`,label:`Components`,children:[{value:`accordion`,label:`Accordion`,href:`#accordion`},{value:`dialog`,label:`Dialog`,href:`#dialog`},{value:`tree`,label:`Tree`,href:`#tree`}]},{value:`changelog`,label:`Changelog`,href:`#changelog`}],r=new Set(n.flatMap(e=>[e,...e.children??[]]).filter(e=>e.href).map(e=>e.value));function i(n){let r=``;for(let a of n){let n=`
      ${a.children?`<ui-tree-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-tree-item-indicator>`:``}
      ${a.label}`;r+=`
      <ui-tree-item value="${a.value}">
        ${a.href?`<ui-tree-item-label as-child><a href="${a.href}">${n}</a></ui-tree-item-label>`:`<ui-tree-item-label>${n}</ui-tree-item-label>`}
        ${a.children?`<ui-tree-group>${i(a.children)}</ui-tree-group>`:``}
      </ui-tree-item>`}return r}function a(e){e.innerHTML=`
    <ui-tree aria-label="Docs" mode="none" current="tree">
      ${i(n)}
    </ui-tree>
  `;let t=e.querySelector(`ui-tree`);t.items=n,t.addEventListener(`action`,e=>{let{value:n,event:i}=e.detail;r.has(n)&&(i?.preventDefault(),t.setAttribute(`current`,n))})}export{a as mount};