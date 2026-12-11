import{T as e,_ as n,a as u}from"../chunks/chunk-V4LHUZ3D.js";function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-toolbar aria-label="Text">
      <ui-number-input default-value="14" min="8" max="72">
        <ui-number-input-group>
          <ui-number-input-decrement>
            <button aria-label="Decrease font size">
              ${u(e,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-number-input-decrement>
          <ui-toolbar-input>
            <ui-number-input-control>
              <input aria-label="Font size" />
            </ui-number-input-control>
          </ui-toolbar-input>
          <ui-number-input-increment>
            <button aria-label="Increase font size">
              ${u(n,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-number-input-increment>
        </ui-number-input-group>
      </ui-number-input>
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toolbar-input>
        <input aria-label="Find" placeholder="Find\u2026" />
      </ui-toolbar-input>
    </ui-toolbar>
  `)}export{r as mount};
