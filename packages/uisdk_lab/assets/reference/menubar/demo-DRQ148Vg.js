import"../chunks/menu-DH5cIJYy.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";import{log as r}from"../shared/log-DJU3a264.js";import"../chunks/menubar-BEwAHH5N.js";var i=[`Q3 roadmap`,`Launch checklist`,`Offsite notes`],a=[`PDF`,`Markdown`,`HTML`],o=[`Light`,`Dark`,`System`];function s(s){let c=e(n,{"aria-hidden":`true`}).outerHTML,l=e(t,{"aria-hidden":`true`}).outerHTML;s.innerHTML=`
    <ui-menubar>
      <ui-menu>
        <ui-menu-trigger>
          <button>File</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-item value="New document" shortcut="mod+n">New Document</ui-menu-item>
          <ui-menu-item value="Open" shortcut="mod+o">Open…</ui-menu-item>
          <ui-menu-sub>
            <ui-menu-sub-trigger>
              Open Recent
              ${c}
            </ui-menu-sub-trigger>
            <ui-menu-sub-content>
              ${i.map(e=>`<ui-menu-item value="${e}">${e}</ui-menu-item>`).join(``)}
            </ui-menu-sub-content>
          </ui-menu-sub>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-sub>
            <ui-menu-sub-trigger>
              Export
              ${c}
            </ui-menu-sub-trigger>
            <ui-menu-sub-content>
              ${a.map(e=>`<ui-menu-item value="Export as ${e}">${e}</ui-menu-item>`).join(``)}
            </ui-menu-sub-content>
          </ui-menu-sub>
          <ui-menu-item value="Print" shortcut="mod+p">Print…</ui-menu-item>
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
          <ui-menu-item value="Find" shortcut="mod+f">Find…</ui-menu-item>
        </ui-menu-content>
      </ui-menu>
      <ui-menu>
        <ui-menu-trigger>
          <button>View</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-checkbox-item value="Ruler">
            <ui-menu-item-indicator>${l}</ui-menu-item-indicator>
            Show Ruler
          </ui-menu-checkbox-item>
          <ui-menu-checkbox-item value="Word count" default-checked>
            <ui-menu-item-indicator>${l}</ui-menu-item-indicator>
            Show Word Count
          </ui-menu-checkbox-item>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-radio-group default-value="System">
            <ui-menu-group-label>Appearance</ui-menu-group-label>
            ${o.map(e=>`
                  <ui-menu-radio-item value="${e}">
                    <ui-menu-item-indicator></ui-menu-item-indicator>
                    ${e}
                  </ui-menu-radio-item>`).join(``)}
          </ui-menu-radio-group>
        </ui-menu-content>
      </ui-menu>
    </ui-menubar>
  `;let[u,d]=s.querySelectorAll(`ui-menu`);for(let e of[u,d])e.addEventListener(`action`,e=>r(s,`Chose ${e.detail.value}`));for(let e of s.querySelectorAll(`ui-menu-checkbox-item`))e.addEventListener(`checkedchange`,t=>{r(s,`${e.value} ${t.detail.value?`on`:`off`}`)});s.querySelector(`ui-menu-radio-group`).addEventListener(`valuechange`,e=>r(s,`${e.detail.value} appearance`))}export{s as mount};