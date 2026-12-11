import{a}from"../chunks/chunk-M6JXTHZX.js";import{T as n,_ as i,a as e}from"../chunks/chunk-V4LHUZ3D.js";var p=0;function s(u){let t=`order-${++p}`;u.hasChildNodes()||(u.innerHTML=`
    <div data-slot="stack">
      <form data-slot="stack" id="${t}">
        <ui-field>
          <ui-field-label>Quantity</ui-field-label>
          <ui-number-input name="quantity" default-value="2" min="1">
            <ui-number-input-group>
              <ui-number-input-decrement>
                <button aria-label="Decrease">
                  ${e(n,{"aria-hidden":"true"}).outerHTML}
                </button>
              </ui-number-input-decrement>
              <ui-number-input-control>
                <input />
              </ui-number-input-control>
              <ui-number-input-increment>
                <button aria-label="Increase">
                  ${e(i,{"aria-hidden":"true"}).outerHTML}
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
                  ${e(n,{"aria-hidden":"true"}).outerHTML}
                </button>
              </ui-number-input-decrement>
              <ui-number-input-control>
                <input />
              </ui-number-input-control>
              <ui-number-input-increment>
                <button aria-label="Increase">
                  ${e(i,{"aria-hidden":"true"}).outerHTML}
                </button>
              </ui-number-input-increment>
            </ui-number-input-group>
          </ui-number-input>
        </ui-field>
      </form>
      <ui-field>
        <ui-field-label>Gift cards</ui-field-label>
        <ui-number-input name="gift-cards" form="${t}" default-value="0" min="0">
          <ui-number-input-group>
            <ui-number-input-decrement>
              <button aria-label="Decrease">
                ${e(n,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-number-input-decrement>
            <ui-number-input-control>
              <input />
            </ui-number-input-control>
            <ui-number-input-increment>
              <button aria-label="Increase">
                ${e(i,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-number-input-increment>
          </ui-number-input-group>
        </ui-number-input>
      </ui-field>
      <div data-slot="row">
        <button type="reset" form="${t}">Reset</button>
        <button type="submit" form="${t}" data-variant="solid">Save</button>
      </div>
    </div>
  `);let[,m]=u.querySelectorAll("ui-number-input");m.format={style:"currency",currency:"USD"};let r=u.querySelector("form");r.addEventListener("submit",o=>{o.preventDefault();let l=[...new FormData(r)].map(([b,d])=>`${b}=${d}`);a(u,`Submitted ${l.join(", ")}`)})}export{s as mount};
