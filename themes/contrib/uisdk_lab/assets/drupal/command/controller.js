import{a as o}from"../chunks/chunk-M6JXTHZX.js";var u=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}];function c(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="push">Open Themes</button>
        <button type="button" data-action="pop">Back</button>
        <button type="button" data-action="highlight">Highlight Dark</button>
        <button type="button" data-action="search">Search \u201Cli\u201D</button>
        <button type="button" data-action="run">Run Highlighted</button>
        <button type="button" data-action="focus">Focus</button>
      </div>
      <ui-command>
        <ui-command-input>
          <input aria-label="Search commands" />
        </ui-command-input>
        <ui-command-list>
          <ui-command-page>
            <ui-command-item value="theme" page="theme">Change theme\u2026</ui-command-item>
          </ui-command-page>
          <ui-command-page value="theme">
            ${u.map(t=>`<ui-command-item value="${t.value}">${t.label}</ui-command-item>`).join("")}
          </ui-command-page>
        </ui-command-list>
      </ui-command>
    </div>
  `);let n=e.querySelector("ui-command"),a=n.api,i={push:()=>a.push("theme"),pop:()=>a.pop(),highlight:()=>a.setValue("dark"),search:()=>a.setQuery("li"),run:()=>a.run(),focus:()=>a.focus()};for(let t of e.querySelectorAll("[data-action]"))t.addEventListener("click",()=>i[t.dataset.action]());n.addEventListener("action",t=>o(e,`Ran ${t.detail.value}`))}export{c as mount};
