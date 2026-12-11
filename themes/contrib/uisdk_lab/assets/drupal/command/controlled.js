import{a as m}from"../chunks/chunk-M6JXTHZX.js";var n=[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}];function d(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-command default-value="dark" default-pages="theme">
      <ui-command-input>
        <input aria-label="Search themes" placeholder="Search themes\u2026" />
      </ui-command-input>
      <ui-command-list>
        <ui-command-page>
          <ui-command-item value="theme" page="theme">Change theme\u2026</ui-command-item>
        </ui-command-page>
        <ui-command-page value="theme">
          ${n.map(e=>`<ui-command-item value="${e.value}">${e.label}</ui-command-item>`).join("")}
        </ui-command-page>
      </ui-command-list>
    </ui-command>
  `);let i=a.querySelector("ui-command");i.addEventListener("valuechange",e=>m(a,`Highlighted ${e.detail.value??"nothing"} (${e.detail.reason})`)),i.addEventListener("querychange",e=>m(a,`Query \u201C${e.detail.value}\u201D (${e.detail.reason})`)),i.addEventListener("pageschange",e=>m(a,`Pages [${e.detail.value.join(", ")}] (${e.detail.reason})`)),i.addEventListener("action",e=>m(a,`Ran ${e.detail.value}`))}export{d as mount};
