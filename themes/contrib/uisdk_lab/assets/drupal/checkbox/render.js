import{_ as n,a as t,k as c}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"design",label:"Design",checked:!0},{value:"engineering",label:"Engineering",checked:!1},{value:"marketing",label:"Marketing",checked:!1},{value:"sales",label:"Sales",checked:!1}],i=l=>t(l?c:n,{"aria-hidden":"true"}).outerHTML;function d(l){l.hasChildNodes()||(l.innerHTML=`
    <fieldset>
      <legend>Topics you follow</legend>
      <div data-slot="row">
        ${s.map(e=>`<ui-checkbox name="topics" value="${e.value}"${e.checked?" default-checked":""}>${i(e.checked)}${e.label}</ui-checkbox>`).join("")}
      </div>
    </fieldset>
  `);let a=e=>{e.querySelector("svg").outerHTML=i(e.hasAttribute("data-checked"))};new MutationObserver(e=>e.forEach(r=>a(r.target))).observe(l,{subtree:!0,attributeFilter:["data-checked"]}),l.querySelectorAll("ui-checkbox").forEach(a)}export{d as mount};
