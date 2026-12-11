import{a as i}from"./chunks/chunk-M6JXTHZX.js";import{a as t,k as r,n as a}from"./chunks/chunk-V4LHUZ3D.js";var d=["Q3 roadmap","Launch checklist","Offsite notes"],l=["PDF","Markdown","HTML"],h=["Light","Dark","System"];function b(u){let m=t(a,{"aria-hidden":"true"}).outerHTML,o=t(r,{"aria-hidden":"true"}).outerHTML;u.hasChildNodes()||(u.innerHTML=`
    <ui-menubar>
      <ui-menu>
        <ui-menu-trigger>
          <button>File</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-item value="New document" shortcut="mod+n">New Document</ui-menu-item>
          <ui-menu-item value="Open" shortcut="mod+o">Open\u2026</ui-menu-item>
          <ui-menu-sub>
            <ui-menu-sub-trigger>
              Open Recent
              ${m}
            </ui-menu-sub-trigger>
            <ui-menu-sub-content>
              ${d.map(e=>`<ui-menu-item value="${e}">${e}</ui-menu-item>`).join("")}
            </ui-menu-sub-content>
          </ui-menu-sub>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-sub>
            <ui-menu-sub-trigger>
              Export
              ${m}
            </ui-menu-sub-trigger>
            <ui-menu-sub-content>
              ${l.map(e=>`<ui-menu-item value="Export as ${e}">${e}</ui-menu-item>`).join("")}
            </ui-menu-sub-content>
          </ui-menu-sub>
          <ui-menu-item value="Print" shortcut="mod+p">Print\u2026</ui-menu-item>
        </ui-menu-content>
      </ui-menu>
      <ui-menu>
        <ui-menu-trigger>
          <button>Edit</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-item value="Undo" shortcut="mod+z" disabled>Undo</ui-menu-item>
          <ui-menu-item value="Redo" shortcut="mod+shift+z">Redo</ui-menu-item>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-item value="Cut" shortcut="mod+x">Cut</ui-menu-item>
          <ui-menu-item value="Copy" shortcut="mod+c">Copy</ui-menu-item>
          <ui-menu-item value="Paste" shortcut="mod+v">Paste</ui-menu-item>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-item value="Find" shortcut="mod+f">Find\u2026</ui-menu-item>
        </ui-menu-content>
      </ui-menu>
      <ui-menu>
        <ui-menu-trigger>
          <button>View</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-checkbox-item value="Ruler">
            <ui-menu-item-indicator>${o}</ui-menu-item-indicator>
            Show Ruler
          </ui-menu-checkbox-item>
          <ui-menu-checkbox-item value="Word count" default-checked>
            <ui-menu-item-indicator>${o}</ui-menu-item-indicator>
            Show Word Count
          </ui-menu-checkbox-item>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-radio-group default-value="System">
            <ui-menu-group-label>Appearance</ui-menu-group-label>
            ${h.map(e=>`
                  <ui-menu-radio-item value="${e}">
                    <ui-menu-item-indicator></ui-menu-item-indicator>
                    ${e}
                  </ui-menu-radio-item>`).join("")}
          </ui-menu-radio-group>
        </ui-menu-content>
      </ui-menu>
    </ui-menubar>
  `);let[c,s]=u.querySelectorAll("ui-menu");for(let e of[c,s])e.addEventListener("action",n=>i(u,`Chose ${n.detail.value}`));for(let e of u.querySelectorAll("ui-menu-checkbox-item"))e.addEventListener("checkedchange",n=>{i(u,`${e.value} ${n.detail.value?"on":"off"}`)});u.querySelector("ui-menu-radio-group").addEventListener("valuechange",e=>i(u,`${e.detail.value} appearance`))}export{b as mount};
