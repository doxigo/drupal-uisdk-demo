import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a as t,k as n,l as r}from"../chunks/chunk-V4LHUZ3D.js";var a=[{value:"standard",label:"Standard"},{value:"express",label:"Express"},{value:"overnight",label:"Overnight"}];function d(e){e.hasChildNodes()||(e.innerHTML=`
    <form data-slot="stack">
      <ui-field name="shipping">
        <ui-field-label>Shipping method</ui-field-label>
        <ui-select required placeholder="Select a shipping method">
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${t(r,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content>
            ${a.map(i=>`
                  <ui-select-item value="${i.value}">
                    ${i.label}
                    <ui-select-item-indicator>${t(n,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
        <ui-field-description>Express arrives in two business days.</ui-field-description>
        <ui-field-error match="valueMissing">Choose a shipping method.</ui-field-error>
      </ui-field>
      <button type="submit" data-variant="solid">Continue</button>
    </form>
  `);let l=e.querySelector("form");l.addEventListener("submit",i=>{i.preventDefault(),u(e,`Submitted shipping=${new FormData(l).get("shipping")}`)})}export{d as mount};
