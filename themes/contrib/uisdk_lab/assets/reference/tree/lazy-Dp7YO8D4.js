import"../chunks/tree-CUfQVVoU.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import{t as n}from"../chunks/loader-circle-BrJxa75y.js";import{t as r}from"../chunks/rotate-cw-DnBnU4LZ.js";var i=[{value:`users`,label:`users`,branch:!0},{value:`orders`,label:`orders`,branch:!0},{value:`archive`,label:`archive`,branch:!0}],a=!1;async function o(e,t){if(await new Promise((e,n)=>{let r=setTimeout(e,800);t.addEventListener(`abort`,()=>(clearTimeout(r),n(t.reason)))}),e===`archive`&&!a)throw a=!0,Error(`Network error`);return Array.from({length:3},(t,n)=>({value:`${e}/${n+1}`,label:`${e.slice(0,-1)}_${n+1}.json`}))}var s=(t,n)=>e(t,{"aria-hidden":`true`,"data-show":n}).outerHTML,c=e=>e.map(e=>`
        <ui-tree-item value="${e.value}"${e.branch?` branch`:``}>
          <ui-tree-item-label>
            ${e.branch?`<ui-tree-item-indicator>
                    ${s(n,`loading`)}
                    ${s(r,`failed`)}
                    ${s(t,`idle`)}
                  </ui-tree-item-indicator>`:``}
            ${e.label}
          </ui-tree-item-label>
        </ui-tree-item>`).join(``);function l(e){e.innerHTML=`
    <ui-tree aria-label="Database">
      ${c(i)}
    </ui-tree>
  `;let t=e.querySelector(`ui-tree`);t.loadChildren=async(e,{signal:n})=>{let r=await o(e,n);t.querySelector(`ui-tree-item[value="${e}"]`).insertAdjacentHTML(`beforeend`,`<ui-tree-group>${c(r)}</ui-tree-group>`)},t.announcement=({type:e,label:t})=>({expanded:`Expanded`,collapsed:`Collapsed`,loading:`Loading ${t}`,"load-failed":`${t} didn't load. Try again.`})[e]}export{l as mount};