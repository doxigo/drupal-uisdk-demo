import"../chunks/field-hx8J33oV.js";import"../chunks/number-input-By6hWEkl.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";import{log as r}from"../shared/log-DJU3a264.js";var i=0;function a(a){let o=`order-${++i}`;a.innerHTML=`
    <div data-slot="stack">
      <form data-slot="stack" id="${o}">
        <ui-field>
          <ui-field-label>Quantity</ui-field-label>
          <ui-number-input name="quantity" default-value="2" min="1">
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
        </ui-field>
        <ui-field>
          <ui-field-label>Tip</ui-field-label>
          <ui-number-input name="tip" default-value="4.5" min="0" step="0.5">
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
        </ui-field>
      </form>
      <ui-field>
        <ui-field-label>Gift cards</ui-field-label>
        <ui-number-input name="gift-cards" form="${o}" default-value="0" min="0">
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
      </ui-field>
      <div data-slot="row">
        <button type="reset" form="${o}">Reset</button>
        <button type="submit" form="${o}" data-variant="solid">Save</button>
      </div>
    </div>
  `;let[,s]=a.querySelectorAll(`ui-number-input`);s.format={style:`currency`,currency:`USD`};let c=a.querySelector(`form`);c.addEventListener(`submit`,e=>{e.preventDefault();let t=[...new FormData(c)].map(([e,t])=>`${e}=${t}`);r(a,`Submitted ${t.join(`, `)}`)})}export{a as mount};