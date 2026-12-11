import{a as t}from"../chunks/chunk-M6JXTHZX.js";import{a as e,k as u,n}from"../chunks/chunk-V4LHUZ3D.js";function a(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="row">
      <ui-menu>
        <ui-menu-trigger>
          <button>Document</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-item value="undo" shortcut="mod+z" disabled>
            Undo
          </ui-menu-item>
          <ui-menu-item value="redo" shortcut="mod+shift+z">
            Redo
          </ui-menu-item>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-checkbox-item value="autosave" default-checked disabled>
            <ui-menu-item-indicator>${e(u,{"aria-hidden":"true"}).outerHTML}</ui-menu-item-indicator>
            Autosave
          </ui-menu-checkbox-item>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-radio-group default-value="pdf">
            <ui-menu-group-label>Export as</ui-menu-group-label>
            <ui-menu-radio-item value="pdf">
              <ui-menu-item-indicator>${e(u,{"aria-hidden":"true"}).outerHTML}</ui-menu-item-indicator>
              PDF
            </ui-menu-radio-item>
            <ui-menu-radio-item value="docx" disabled>
              <ui-menu-item-indicator>${e(u,{"aria-hidden":"true"}).outerHTML}</ui-menu-item-indicator>
              Word
            </ui-menu-radio-item>
            <ui-menu-radio-item value="markdown">
              <ui-menu-item-indicator>${e(u,{"aria-hidden":"true"}).outerHTML}</ui-menu-item-indicator>
              Markdown
            </ui-menu-radio-item>
          </ui-menu-radio-group>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-sub>
            <ui-menu-sub-trigger disabled>
              Move to
              ${e(n,{"aria-hidden":"true"}).outerHTML}
            </ui-menu-sub-trigger>
            <ui-menu-sub-content>
              <ui-menu-item>Archive</ui-menu-item>
            </ui-menu-sub-content>
          </ui-menu-sub>
        </ui-menu-content>
      </ui-menu>
      <ui-menu>
        <ui-menu-trigger disabled>
          <button>Locked</button>
        </ui-menu-trigger>
        <ui-menu-content>
          <ui-menu-item>Unlock</ui-menu-item>
        </ui-menu-content>
      </ui-menu>
    </div>
  `),i.querySelector("ui-menu").addEventListener("action",m=>t(i,`Chose ${m.detail.value}`))}export{a as mount};
