import"../chunks/resizable-BAlCBzav.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="collapse">Collapse</button>
        <button type="button" data-action="expand">Expand</button>
        <button type="button" data-action="resize">240px</button>
        <button type="button" data-action="read">Read</button>
      </div>
      <ui-resizable>
        <ui-resizable-panel id="controller-sidebar" default-size="30" min-size="20" collapsible>
          <h3>Files</h3>
          <ul>
            <li>page.tsx</li>
            <li>layout.tsx</li>
            <li>globals.css</li>
          </ul>
        </ui-resizable-panel>
        <ui-resizable-handle aria-label="Resize files"></ui-resizable-handle>
        <ui-resizable-panel min-size="30">
          <h3>page.tsx</h3>
          <span data-slot="hint">Saved just now</span>
        </ui-resizable-panel>
      </ui-resizable>
    </div>
  `;let n=t.querySelector(`ui-resizable`).api,r={collapse:()=>n.collapse(`controller-sidebar`),expand:()=>n.expand(`controller-sidebar`),resize:()=>n.resize(`controller-sidebar`,`240px`),read:()=>e(t,`Layout ${n.getLayout().map(Math.round).join(` / `)}${n.isCollapsed(`controller-sidebar`)?`, collapsed`:``}`)};t.querySelectorAll(`[data-action]`).forEach(e=>{e.addEventListener(`click`,()=>r[e.dataset.action]())})}export{t as mount};