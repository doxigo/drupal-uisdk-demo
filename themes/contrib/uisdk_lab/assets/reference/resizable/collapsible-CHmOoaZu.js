import"../chunks/resizable-BAlCBzav.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/folder-Drr6byxG.js";import{t as n}from"../chunks/search-Dnq0diJq.js";import{t as r}from"../chunks/settings-dpXvbWhu.js";function i(i){i.innerHTML=`
    <ui-resizable>
      <ui-resizable-panel default-size="30" min-size="25" collapsible collapsed-size="48px">
        <ul>
          <li data-slot="row">
            ${e(t,{"aria-hidden":`true`}).outerHTML}
            <span>Files</span>
          </li>
          <li data-slot="row">
            ${e(n,{"aria-hidden":`true`}).outerHTML}
            <span>Search</span>
          </li>
          <li data-slot="row">
            ${e(r,{"aria-hidden":`true`}).outerHTML}
            <span>Settings</span>
          </li>
        </ul>
      </ui-resizable-panel>
      <ui-resizable-handle aria-label="Resize sidebar"><div></div></ui-resizable-handle>
      <ui-resizable-panel min-size="40">
        <h3>README.md</h3>
        <span data-slot="hint">Edited by Inès Moreau</span>
      </ui-resizable-panel>
    </ui-resizable>
  `}export{i as mount};