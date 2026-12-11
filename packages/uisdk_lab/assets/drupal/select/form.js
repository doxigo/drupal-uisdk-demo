import{a as r}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as u,l as s}from"../chunks/chunk-V4LHUZ3D.js";var m=[{value:"au",label:"Australia"},{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"jp",label:"Japan"},{value:"es",label:"Spain"},{value:"se",label:"Sweden"}],f=["Design","Engineering","Marketing","Research","Sales"],b=["Daily","Weekly","Monthly"],a=(t,l)=>`
  <ui-select-item value="${t}">
    ${l}
    <ui-select-item-indicator>${i(u,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
  </ui-select-item>
`,n=`
  <ui-select-trigger>
    <button>
      <ui-select-value></ui-select-value>
      ${i(s,{"aria-hidden":"true"}).outerHTML}
    </button>
  </ui-select-trigger>
`;function g(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <form id="select-newsletter" data-slot="stack">
        <ui-field>
          <ui-field-label>Country</ui-field-label>
          <ui-select name="country" auto-complete="country" required placeholder="Select a country">
            ${n}
            <ui-select-content>
              ${m.map(e=>a(e.value,e.label)).join("")}
            </ui-select-content>
          </ui-select>
        </ui-field>
        <ui-field>
          <ui-field-label>Topics</ui-field-label>
          <ui-select name="topics" multiple default-value="Design">
            ${n}
            <ui-select-content>
              ${f.map(e=>a(e,e)).join("")}
            </ui-select-content>
          </ui-select>
        </ui-field>
      </form>
      <ui-field>
        <ui-field-label>Frequency</ui-field-label>
        <ui-select name="frequency" form="select-newsletter" default-value="Weekly">
          ${n}
          <ui-select-content>
            ${b.map(e=>a(e,e)).join("")}
          </ui-select-content>
        </ui-select>
      </ui-field>
      <div data-slot="row">
        <button type="submit" form="select-newsletter" data-variant="solid">Save</button>
        <button type="reset" form="select-newsletter">Reset</button>
      </div>
    </div>
  `);let l=t.querySelector("form");l.addEventListener("submit",e=>{e.preventDefault();let c=[...new FormData(l)].map(([o,d])=>`${o}=${d}`);r(t,`Submitted ${c.join("&")}`)})}export{g as mount};
