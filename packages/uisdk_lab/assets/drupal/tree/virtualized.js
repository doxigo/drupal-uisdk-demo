import"../chunks/chunk-NUFRM6SI.js";import"../chunks/chunk-JYXGYRZU.js";import{b as u}from"../chunks/chunk-PP22WTEI.js";import{a as p,n as v}from"../chunks/chunk-V4LHUZ3D.js";var f=Array.from({length:100},(o,e)=>({value:`folder-${e+1}`,label:`Folder ${e+1}`,children:Array.from({length:100},(l,i)=>({value:`folder-${e+1}/file-${i+1}`,label:`File ${i+1}.txt`}))})),n=32,g=288;function b(o){o.hasChildNodes()||(o.innerHTML=`
    <div data-slot="scroll">
      <ui-tree aria-label="Archive" default-expanded="folder-1"></ui-tree>
    </div>
  `);let e=o.querySelector("div"),l=o.querySelector("ui-tree"),i=u(f,["folder-1"]),c=new Map,d=()=>{l.style.height=`${i.length*n}px`;let a=Math.max(0,Math.floor(e.scrollTop/n)-4),m=Math.min(i.length,Math.ceil((e.scrollTop+g)/n)+4),r=new Map(i.slice(a,m).map(t=>[t.item.value,t]));for(let[t,s]of c)r.has(t)||(s.remove(),c.delete(t));for(let[t,{item:s,index:T}]of r){let h=c.get(t);h||(l.insertAdjacentHTML("beforeend",`<ui-tree-item value="${s.value}">
            <ui-tree-item-label>
              ${s.children?`<ui-tree-item-indicator>${p(v,{"aria-hidden":"true"}).outerHTML}</ui-tree-item-indicator>`:""}
              ${s.label}
            </ui-tree-item-label>
          </ui-tree-item>`),h=l.lastElementChild,c.set(t,h)),h.style.top=`${T*n}px`}};d(),l.items=f,e.addEventListener("scroll",d),l.addEventListener("expandedchange",a=>{i=u(f,a.detail.value),d()}),l.addEventListener("highlight",a=>{let{index:m}=a.detail,r=m*n;r<e.scrollTop?e.scrollTop=r:r+n>e.scrollTop+e.clientHeight-10&&(e.scrollTop=r+n-e.clientHeight+10),d()})}export{b as mount};
