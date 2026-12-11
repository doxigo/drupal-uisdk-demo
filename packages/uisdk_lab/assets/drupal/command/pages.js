import{U as u,a as i,d as o,va as c}from"../chunks/chunk-V4LHUZ3D.js";var p=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}],g=[{value:"design",label:"Design"},{value:"engineering",label:"Engineering"},{value:"marketing",label:"Marketing"}];function h(n){n.hasChildNodes()||(n.innerHTML=`
    <ui-command>
      <div data-slot="row"></div>
      <ui-command-input>
        <input aria-label="Search commands" placeholder="What do you need?" />
      </ui-command-input>
      <ui-command-empty>No results found.</ui-command-empty>
      <ui-command-list>
        <ui-command-page>
          <ui-command-group>
            <ui-command-group-label>Workspace</ui-command-group-label>
            <ui-command-item value="theme" page="theme">
              <ui-command-item-icon>${i(u,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>
              Change theme\u2026
            </ui-command-item>
            <ui-command-item value="teams" page="teams">
              <ui-command-item-icon>${i(c,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>
              Switch team\u2026
            </ui-command-item>
          </ui-command-group>
        </ui-command-page>
        <ui-command-page value="theme">
          ${p.map(e=>`<ui-command-item value="${e.value}">${e.label}</ui-command-item>`).join("")}
        </ui-command-page>
        <ui-command-page value="teams">
          ${g.map(e=>`<ui-command-item value="${e.value}">${e.label}</ui-command-item>`).join("")}
        </ui-command-page>
      </ui-command-list>
    </ui-command>
  `);let a=n.querySelector("ui-command"),d=a.querySelector("div"),l=a.querySelector("input"),r=a.querySelector("ui-command-list"),m=document.createElement("ui-command-item");m.setAttribute("value","back"),m.innerHTML=`<ui-command-item-icon mirror>${i(o,{"aria-hidden":"true"}).outerHTML}</ui-command-item-icon>Go back`,a.addEventListener("action",e=>{e.detail.value==="back"&&a.api.pop()}),a.addEventListener("pageschange",e=>{let t=e.detail.value;d.innerHTML=t.map(s=>`<span data-slot="badge">${s}</span>`).join(""),l.placeholder=t.length?"Search\u2026 (Backspace to go back)":"What do you need?",t.length?m.isConnected||r.append(m):m.remove()})}export{h as mount};
