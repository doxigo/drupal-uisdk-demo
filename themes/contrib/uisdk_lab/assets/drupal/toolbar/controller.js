import{d as u}from"../chunks/chunk-3T5ZIO57.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{a as n}from"../chunks/chunk-M6JXTHZX.js";import"../chunks/chunk-EY4UNVZD.js";import{L as r,M as i,a as l,g as a}from"../chunks/chunk-V4LHUZ3D.js";var c=[{label:"Bold",icon:a},{label:"Italic",icon:r},{label:"Insert link",icon:i}];function m(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Focus Toolbar</button>
      </div>
      <ui-toolbar aria-label="Notes formatting">
        ${c.map(o=>`
              <ui-toolbar-button>
                <button aria-label="${o.label}">
                  ${l(o.icon,{"aria-hidden":"true"}).outerHTML}
                </button>
              </ui-toolbar-button>
            `).join("")}
      </ui-toolbar>
      <textarea aria-label="Notes" placeholder="Type, then press Alt+F10"></textarea>
    </div>
  `);let e=t.querySelector("ui-toolbar");return t.querySelector('[data-slot="controls"] button').addEventListener("click",()=>e.api.focus()),e.querySelectorAll("button").forEach((o,b)=>{o.addEventListener("click",()=>n(t,c[b].label))}),u("alt+f10",()=>e.api.focus(),{allowInInput:!0})}export{m as mount};
