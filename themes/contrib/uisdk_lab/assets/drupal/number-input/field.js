import{T as u,_ as n,a as e}from"../chunks/chunk-V4LHUZ3D.js";function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-field>
      <ui-field-label>Tickets</ui-field-label>
      <ui-number-input default-value="2" min="1">
        <ui-number-input-group>
          <ui-number-input-decrement>
            <button aria-label="Decrease">
              ${e(u,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-number-input-decrement>
          <ui-number-input-control>
            <input />
          </ui-number-input-control>
          <ui-number-input-increment>
            <button aria-label="Increase">
              ${e(n,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-number-input-increment>
        </ui-number-input-group>
      </ui-number-input>
      <ui-field-description>Each ticket admits one person to the workshop.</ui-field-description>
    </ui-field>
  `)}export{r as mount};
