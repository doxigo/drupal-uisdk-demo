import"../chunks/field-hx8J33oV.js";import"../chunks/number-input-By6hWEkl.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";function r(r){r.innerHTML=`
    <ui-field>
      <ui-field-label>Temperature</ui-field-label>
      <ui-number-input default-value="-2" min="-20" max="40">
        <ui-number-input-group>
          <ui-number-input-decrement>
            <button aria-label="Colder">
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-number-input-decrement>
          <ui-number-input-control>
            <input />
          </ui-number-input-control>
          <ui-number-input-increment>
            <button aria-label="Warmer"></button>
          </ui-number-input-increment>
        </ui-number-input-group>
      </ui-number-input>
    </ui-field>
  `;let i=r.querySelector(`ui-number-input`);i.format={style:`unit`,unit:`celsius`};let a=r.querySelector(`[aria-label="Colder"]`),o=r.querySelector(`[aria-label="Warmer"]`),s=e(n,{"aria-hidden":`true`}).outerHTML,c=e=>{a.title=e===-20?`As cold as it goes`:`Colder`,o.innerHTML=e===40?`<span>Max</span>`:s};i.addEventListener(`valuechange`,e=>c(e.detail.value)),c(i.value)}export{r as mount};