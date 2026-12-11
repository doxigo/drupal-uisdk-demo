import{a as d}from"../chunks/chunk-M6JXTHZX.js";var l=[{value:"standard",label:"Standard",detail:"Free, 5 to 7 days"},{value:"express",label:"Express",detail:"$9, 2 days"},{value:"overnight",label:"Overnight",detail:"$24, next day"}];function n(a){let t=crypto.randomUUID();a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Shipping speed</ui-field-label>
        <ui-radio-group name="shipping" form="${t}-checkout" required default-value="standard">
          ${l.map(e=>`
                <label data-slot="label">
                  <ui-radio value="${e.value}">
                    <ui-radio-indicator></ui-radio-indicator>
                  </ui-radio>
                  ${e.label}
                  <span data-slot="hint">(${e.detail})</span>
                </label>
              `).join("")}
        </ui-radio-group>
      </ui-field>
      <form data-slot="row" id="${t}-checkout">
        <button type="submit" data-variant="solid">Continue</button>
        <button type="reset">Reset</button>
      </form>
    </div>
  `);let i=a.querySelector("form");i.addEventListener("submit",e=>{e.preventDefault(),d(a,`Submitted shipping=${new FormData(i).get("shipping")}`)})}export{n as mount};
