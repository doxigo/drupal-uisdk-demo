import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a as n,k as o}from"../chunks/chunk-V4LHUZ3D.js";var a=Array.from({length:27},(t,i)=>{let e=i-12,l=`UTC${e<0?"\u2212":"+"}${String(Math.abs(e)).padStart(2,"0")}:00`;return{value:`utc${e}`,label:l}});function m(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-listbox default-value="utc9" aria-label="Time zone">
      ${a.map((i,e)=>`
            <ui-listbox-item value="${i.value}" index="${e}">
              ${i.label}
              <ui-listbox-item-indicator>${n(o,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-indicator>
            </ui-listbox-item>`).join("")}
    </ui-listbox>
  `),t.querySelector("ui-listbox").addEventListener("highlight",i=>{let{value:e,index:l}=i.detail;e&&u(t,`Focused ${a[l].label} (${l+1} of ${a.length})`)})}export{m as mount};
