import{a as l}from"../chunks/chunk-M6JXTHZX.js";function o(e){e.hasChildNodes()||(e.innerHTML=`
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
  `);let a=e.querySelector("ui-resizable").api,i={collapse:()=>a.collapse("controller-sidebar"),expand:()=>a.expand("controller-sidebar"),resize:()=>a.resize("controller-sidebar","240px"),read:()=>l(e,`Layout ${a.getLayout().map(Math.round).join(" / ")}${a.isCollapsed("controller-sidebar")?", collapsed":""}`)};e.querySelectorAll("[data-action]").forEach(t=>{t.addEventListener("click",()=>i[t.dataset.action]())})}export{o as mount};
