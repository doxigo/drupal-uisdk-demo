import{T as i,_ as n,a as e}from"../chunks/chunk-V4LHUZ3D.js";function r(u){u.hasChildNodes()||(u.innerHTML=`
    <ui-field>
      <ui-field-label>Guests</ui-field-label>
      <ui-number-input default-value="2" min="1" max="8">
        <ui-number-input-group>
          <ui-number-input-decrement>
            <button aria-label="Decrease">
              ${e(i,{"aria-hidden":"true"}).outerHTML}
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
      <ui-field-description>Tables seat between 1 and 8 guests.</ui-field-description>
    </ui-field>
  `)}export{r as mount};
