import"../chunks/tree-CUfQVVoU.js";import{i as e}from"../chunks/tree-collection-CFCJzD9K.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";var r=Array.from({length:100},(e,t)=>({value:`folder-${t+1}`,label:`Folder ${t+1}`,children:Array.from({length:100},(e,n)=>({value:`folder-${t+1}/file-${n+1}`,label:`File ${n+1}.txt`}))})),i=32,a=288;function o(o){o.innerHTML=`
    <div data-slot="scroll">
      <ui-tree aria-label="Archive" default-expanded="folder-1"></ui-tree>
    </div>
  `;let s=o.querySelector(`div`),c=o.querySelector(`ui-tree`),l=e(r,[`folder-1`]),u=/* @__PURE__ */ new Map,d=()=>{c.style.height=`${l.length*i}px`;let e=Math.max(0,Math.floor(s.scrollTop/i)-4),r=Math.min(l.length,Math.ceil((s.scrollTop+a)/i)+4),o=new Map(l.slice(e,r).map(e=>[e.item.value,e]));for(let[e,t]of u)o.has(e)||(t.remove(),u.delete(e));for(let[e,{item:r,index:a}]of o){let o=u.get(e);o||(c.insertAdjacentHTML(`beforeend`,`<ui-tree-item value="${r.value}">
            <ui-tree-item-label>
              ${r.children?`<ui-tree-item-indicator>${t(n,{"aria-hidden":`true`}).outerHTML}</ui-tree-item-indicator>`:``}
              ${r.label}
            </ui-tree-item-label>
          </ui-tree-item>`),o=c.lastElementChild,u.set(e,o)),o.style.top=`${a*i}px`}};d(),c.items=r,s.addEventListener(`scroll`,d),c.addEventListener(`expandedchange`,t=>{l=e(r,t.detail.value),d()}),c.addEventListener(`highlight`,e=>{let{index:t}=e.detail,n=t*i;n<s.scrollTop?s.scrollTop=n:n+i>s.scrollTop+s.clientHeight-10&&(s.scrollTop=n+i-s.clientHeight+10),d()})}export{o as mount};