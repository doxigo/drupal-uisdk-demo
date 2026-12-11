import{a as m}from"../chunks/chunk-M6JXTHZX.js";var t=[{type:"group",label:"Navigation",items:[{value:"home",label:"Go home",keywords:["start"]},{value:"inbox",label:"Open inbox",shortcut:"mod+i"}]},{type:"separator"},{type:"group",label:"Preferences",items:[{value:"theme",label:"Change theme\u2026",items:[{value:"light",label:"Light"},{value:"dark",label:"Dark"},{value:"system",label:"System"}]},{value:"language",label:"Change language\u2026",items:["English","Fran\xE7ais","Deutsch","\u65E5\u672C\u8A9E"]},{value:"sign-out",label:"Sign out",shortcut:"mod+shift+q"}]}];function n(a){a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="stack">
      <ui-command>
        <ui-command-input>
          <input aria-label="Search commands" placeholder="Type a command\u2026" />
        </ui-command-input>
        <ui-command-empty>No results found.</ui-command-empty>
        <template>
          <ui-command-list>
            <ui-command-group>
              <ui-command-group-label></ui-command-group-label>
              <ui-command-item>
                <ui-command-shortcut></ui-command-shortcut>
              </ui-command-item>
            </ui-command-group>
            <ui-command-separator></ui-command-separator>
          </ui-command-list>
        </template>
      </ui-command>
    </div>
  `);let e=a.querySelector("ui-command");e.items=t,e.addEventListener("action",o=>m(a,`Ran ${o.detail.value}`))}export{n as mount};
