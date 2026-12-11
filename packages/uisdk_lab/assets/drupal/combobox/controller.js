import{a as b}from"../chunks/chunk-M6JXTHZX.js";import{a as l,k as n,l as i}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"ar",label:"Argentina"},{value:"au",label:"Australia"},{value:"at",label:"Austria"},{value:"be",label:"Belgium"},{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark"},{value:"fi",label:"Finland"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"gr",label:"Greece"},{value:"jp",label:"Japan"},{value:"nl",label:"Netherlands"},{value:"es",label:"Spain"},{value:"se",label:"Sweden"},{value:"ch",label:"Switzerland"}],r=o=>u.find(t=>t.value===o)?.label??o;function m(o){o.hasChildNodes()||(o.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="open">Open and Wait</button>
        <button type="button" data-action="search">Search \u201Csw\u201D</button>
        <button type="button" data-action="germany">Choose Germany</button>
        <button type="button" data-action="clear">Clear</button>
      </div>
      <ui-combobox>
        <div data-slot="stack">
          <ui-combobox-label>Country</ui-combobox-label>
          <div data-slot="row">
            <ui-combobox-input>
              <input placeholder="Search countries\u2026" />
            </ui-combobox-input>
            <ui-combobox-trigger>
              <button aria-label="Show countries">${l(i,{"aria-hidden":"true"}).outerHTML}</button>
            </ui-combobox-trigger>
          </div>
        </div>
        <ui-combobox-content hidden>
          <ui-combobox-empty>No countries found.</ui-combobox-empty>
          <ui-combobox-list>
            ${u.map(e=>`
                  <ui-combobox-item value="${e.value}" label="${e.label}">
                    ${e.label}
                    <ui-combobox-item-indicator>${l(n,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                  </ui-combobox-item>
                `).join("")}
          </ui-combobox-list>
        </ui-combobox-content>
      </ui-combobox>
    </div>
  `);let t=o.querySelector("ui-combobox");t.itemToLabel=e=>r(e);let a=t.api,c={open:async()=>{let{reason:e}=await a.open();b(o,`Closed by ${e}, with ${a.getValue()??"nothing"}`)},search:()=>{a.focus(),a.setQuery("sw"),a.open()},germany:()=>a.setValue("de"),clear:()=>a.clear()};for(let e of o.querySelectorAll("[data-action]"))e.addEventListener("click",()=>c[e.dataset.action]())}export{m as mount};
