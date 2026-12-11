import"../chunks/field-hx8J33oV.js";import"../chunks/number-input-By6hWEkl.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";function r(r){r.innerHTML=`
    <ui-field>
      <ui-field-label>Tickets</ui-field-label>
      <ui-number-input default-value="2" min="1">
        <ui-number-input-group>
          <ui-number-input-decrement>
            <button aria-label="Decrease">
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-number-input-decrement>
          <ui-number-input-control>
            <input />
          </ui-number-input-control>
          <ui-number-input-increment>
            <button aria-label="Increase">
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-number-input-increment>
        </ui-number-input-group>
      </ui-number-input>
      <ui-field-description>Each ticket admits one person to the workshop.</ui-field-description>
    </ui-field>
  `}export{r as mount};