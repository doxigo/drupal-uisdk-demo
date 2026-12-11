import{a as b}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as l,l as u,wa as a}from"../chunks/chunk-V4LHUZ3D.js";var n=[{value:"ar",label:"Argentina"},{value:"au",label:"Australia"},{value:"at",label:"Austria"},{value:"be",label:"Belgium"},{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark"},{value:"fi",label:"Finland"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"gr",label:"Greece"},{value:"jp",label:"Japan"},{value:"nl",label:"Netherlands"},{value:"es",label:"Spain"},{value:"se",label:"Sweden"},{value:"ch",label:"Switzerland"}],d=o=>n.find(t=>t.value===o)?.label??o,s=["Design","Engineering","Marketing","Research","Sales"];function v(o){o.hasChildNodes()||(o.innerHTML=`
    <form data-slot="stack">
      <ui-field name="country">
        <ui-field-label>Country</ui-field-label>
        <ui-combobox required>
          <div data-slot="row">
            <ui-combobox-input>
              <input placeholder="Search countries\u2026" />
            </ui-combobox-input>
            <ui-combobox-trigger>
              <button aria-label="Show countries">${i(u,{"aria-hidden":"true"}).outerHTML}</button>
            </ui-combobox-trigger>
          </div>
          <ui-combobox-content hidden>
            <ui-combobox-empty>No countries found.</ui-combobox-empty>
            <ui-combobox-list>
              ${n.map(e=>`
                    <ui-combobox-item value="${e.value}" label="${e.label}">
                      ${e.label}
                      <ui-combobox-item-indicator>${i(l,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                    </ui-combobox-item>
                  `).join("")}
            </ui-combobox-list>
          </ui-combobox-content>
        </ui-combobox>
        <ui-field-description>Where we ship your order.</ui-field-description>
        <div>
          <ui-field-error match="valueMissing">Choose a country.</ui-field-error>
        </div>
      </ui-field>
      <ui-field name="interests">
        <ui-field-label>Interests</ui-field-label>
        <ui-combobox multiple default-value="Design">
          <ui-combobox-chips>
            <ui-combobox-input>
              <input placeholder="Add interests\u2026" />
            </ui-combobox-input>
          </ui-combobox-chips>
          <ui-combobox-content hidden>
            <ui-combobox-list>
              ${s.map(e=>`
                    <ui-combobox-item value="${e}">
                      ${e}
                      <ui-combobox-item-indicator>${i(l,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                    </ui-combobox-item>
                  `).join("")}
            </ui-combobox-list>
          </ui-combobox-content>
          <template>
            <ui-combobox-chip>
              <ui-combobox-chip-remove>
                <button type="button">${i(a,{"aria-hidden":"true"}).outerHTML}</button>
              </ui-combobox-chip-remove>
            </ui-combobox-chip>
          </template>
        </ui-combobox>
      </ui-field>
      <div data-slot="row">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </div>
    </form>
  `),o.querySelector("ui-combobox").itemToLabel=e=>d(e);let t=o.querySelector("form");t.addEventListener("submit",e=>{e.preventDefault();let r=[...new FormData(t)].map(([c,m])=>`${c}=${m}`);b(o,`Submitted ${r.join("&")}`)})}export{v as mount};
