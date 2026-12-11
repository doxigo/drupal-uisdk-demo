import{P as d,a as o,ba as c,n as l}from"../chunks/chunk-V4LHUZ3D.js";var h=[{value:"users",label:"users",branch:!0},{value:"orders",label:"orders",branch:!0},{value:"archive",label:"archive",branch:!0}],u=!1;async function b(r,e){if(await new Promise((a,t)=>{let i=setTimeout(a,800);e.addEventListener("abort",()=>(clearTimeout(i),t(e.reason)))}),r==="archive"&&!u)throw u=!0,new Error("Network error");return Array.from({length:3},(a,t)=>({value:`${r}/${t+1}`,label:`${r.slice(0,-1)}_${t+1}.json`}))}var n=(r,e)=>o(r,{"aria-hidden":"true","data-show":e}).outerHTML,s=r=>r.map(e=>`
        <ui-tree-item value="${e.value}"${e.branch?" branch":""}>
          <ui-tree-item-label>
            ${e.branch?`<ui-tree-item-indicator>
                    ${n(d,"loading")}
                    ${n(c,"failed")}
                    ${n(l,"idle")}
                  </ui-tree-item-indicator>`:""}
            ${e.label}
          </ui-tree-item-label>
        </ui-tree-item>`).join("");function $(r){r.hasChildNodes()||(r.innerHTML=`
    <ui-tree aria-label="Database">
      ${s(h)}
    </ui-tree>
  `);let e=r.querySelector("ui-tree");e.loadChildren=async(a,{signal:t})=>{let i=await b(a,t);e.querySelector(`ui-tree-item[value="${a}"]`).insertAdjacentHTML("beforeend",`<ui-tree-group>${s(i)}</ui-tree-group>`)},e.announcement=({type:a,label:t})=>({expanded:"Expanded",collapsed:"Collapsed",loading:`Loading ${t}`,"load-failed":`${t} didn't load. Try again.`})[a]}export{$ as mount};
