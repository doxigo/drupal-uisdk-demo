import"../chunks/tree-CUfQVVoU.js";import{r as e}from"../chunks/tree-collection-CFCJzD9K.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";import{t as r}from"../chunks/loader-circle-BrJxa75y.js";import{log as i}from"../shared/log-DJU3a264.js";var a=[`src/index.ts`,`src/lib/format.ts`,`src/lib/parse.ts`,`src/routes/home.tsx`,`src/routes/about.tsx`,`tests/`,`package.json`,`tsconfig.json`],o=e(a),s=new Set(a.filter(e=>!e.endsWith(`/`)));function c(e){let i=``;for(let a of e)i+=`
      <ui-tree-item value="${a.value}">
        <ui-tree-item-label>
          ${a.children?`<ui-tree-item-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-tree-item-indicator>`:``}
          <span>${a.label}</span>
          ${t(r,{"aria-hidden":`true`,"data-show":`pending`}).outerHTML}
        </ui-tree-item-label>
        ${a.children?`<ui-tree-group>${c(a.children)}</ui-tree-group>`:``}
      </ui-tree-item>`;return i}function l(e){e.innerHTML=`
    <ui-tree aria-label="Project" default-expanded="src" default-value="src/index.ts" activation="automatic">
      ${c(o)}
    </ui-tree>
  `;let t=e.querySelector(`ui-tree`);t.paths=a,t.addEventListener(`action`,t=>{let{value:n,waitUntil:r}=t.detail;s.has(n)&&r(new Promise(e=>setTimeout(e,600)).then(()=>i(e,`Opened ${n}`)))})}export{l as mount};