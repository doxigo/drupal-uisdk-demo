import{I as a,a as e,ea as l,fa as s}from"../chunks/chunk-V4LHUZ3D.js";function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-resizable>
      <ui-resizable-panel default-size="30" min-size="25" collapsible collapsed-size="48px">
        <ul>
          <li data-slot="row">
            ${e(a,{"aria-hidden":"true"}).outerHTML}
            <span>Files</span>
          </li>
          <li data-slot="row">
            ${e(l,{"aria-hidden":"true"}).outerHTML}
            <span>Search</span>
          </li>
          <li data-slot="row">
            ${e(s,{"aria-hidden":"true"}).outerHTML}
            <span>Settings</span>
          </li>
        </ul>
      </ui-resizable-panel>
      <ui-resizable-handle aria-label="Resize sidebar"><div></div></ui-resizable-handle>
      <ui-resizable-panel min-size="40">
        <h3>README.md</h3>
        <span data-slot="hint">Edited by In\xE8s Moreau</span>
      </ui-resizable-panel>
    </ui-resizable>
  `)}export{r as mount};
