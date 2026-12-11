import{a as l,ea as b,k as n,l as i}from"../chunks/chunk-V4LHUZ3D.js";var c=[{value:"ar",label:"Argentina"},{value:"au",label:"Australia"},{value:"at",label:"Austria"},{value:"be",label:"Belgium"},{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark"},{value:"fi",label:"Finland"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"gr",label:"Greece"},{value:"jp",label:"Japan"},{value:"nl",label:"Netherlands"},{value:"es",label:"Spain"},{value:"se",label:"Sweden"},{value:"ch",label:"Switzerland"}],r=a=>c.find(o=>o.value===a)?.label??a;function s(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-combobox default-value="jp">
      <ui-combobox-trigger>
        <button id="combobox-popup-button" aria-label="Country">
          <span>Japan</span>
          ${l(i,{"aria-hidden":"true"}).outerHTML}
        </button>
      </ui-combobox-trigger>
      <ui-combobox-content hidden anchor="#combobox-popup-button">
        <div data-slot="row">
          ${l(b,{"aria-hidden":"true"}).outerHTML}
          <ui-combobox-input>
            <input autofocus aria-label="Search countries" placeholder="Search\u2026" />
          </ui-combobox-input>
        </div>
        <ui-combobox-empty>No countries found.</ui-combobox-empty>
        <ui-combobox-list>
          ${c.map(e=>`
                <ui-combobox-item value="${e.value}" label="${e.label}">
                  ${e.label}
                  <ui-combobox-item-indicator>${l(n,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `);let o=a.querySelector("ui-combobox"),t=a.querySelector("#combobox-popup-button");o.itemToLabel=r,o.addEventListener("valuechange",e=>{let{value:u}=e.detail;t.querySelector("span").textContent=u?r(u):"Select a country"}),o.addEventListener("openchange",e=>{e.detail.value&&(o.query="")}),o.addEventListener("openchangecomplete",e=>{e.detail.value||t.focus()})}export{s as mount};
