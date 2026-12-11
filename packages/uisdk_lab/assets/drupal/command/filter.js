import{a as i,k as o,l as s}from"../chunks/chunk-V4LHUZ3D.js";var n=[{label:"Home"},{label:"Inbox",keywords:["mail","messages"]},{label:"Documents"},{label:"Downloads"},{label:"New file"},{label:"New folder"},{label:"Copy"},{label:"Paste"},{label:"Delete",keywords:["remove","trash"]},{label:"Zoom in"},{label:"Zoom out"},{label:"Search emoji",keywords:["smiley","face"]},{label:"Keyboard shortcuts",keywords:["hotkeys"]},{label:"Settings",keywords:["preferences"]}],u=[{value:"fuzzy",label:"Fuzzy"},{value:"contains",label:"Contains"},{value:"startsWith",label:"Starts with"},{value:"words",label:"Words"}];function r(l,a){return a.toLowerCase().split(/\s+/).every(e=>l.label.toLowerCase().split(" ").some(t=>t.startsWith(e)))}function c(l){l.hasChildNodes()||(l.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="fuzzy">
          <ui-select-label>Filter</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${i(s,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${u.map(e=>`
                  <ui-select-item value="${e.value}">
                    ${e.label}
                    <ui-select-item-indicator>${i(o,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-command>
        <ui-command-input>
          <input aria-label="Search commands" placeholder="Try \u201Cnf\u201D, \u201Czo in\u201D or \u201Csmiley\u201D" />
        </ui-command-input>
        <ui-command-empty>No results found.</ui-command-empty>
        <ui-command-list>
          ${n.map(e=>`<ui-command-item value="${e.label}"${e.keywords?` keywords="${e.keywords.join(",")}"`:""}>${e.label}</ui-command-item>`).join("")}
        </ui-command-list>
      </ui-command>
    </div>
  `);let a=l.querySelector("ui-command");l.querySelector("ui-select").addEventListener("valuechange",e=>{let t=e.detail.value;t&&(a.filter=t==="words"?r:t)})}export{c as mount};
