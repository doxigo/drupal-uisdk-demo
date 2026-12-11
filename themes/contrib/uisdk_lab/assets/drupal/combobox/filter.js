import{a as o,k as t,l as u}from"../chunks/chunk-V4LHUZ3D.js";var r=[{value:"ar",label:"Argentina",keywords:["rep\xFAblica argentina"]},{value:"au",label:"Australia"},{value:"at",label:"Austria",keywords:["\xF6sterreich"]},{value:"be",label:"Belgium",keywords:["belgi\xEB","belgique"]},{value:"br",label:"Brazil",keywords:["brasil"]},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark",keywords:["danmark"]},{value:"fi",label:"Finland",keywords:["suomi"]},{value:"fr",label:"France"},{value:"de",label:"Germany",keywords:["deutschland"]},{value:"gr",label:"Greece",keywords:["hellas","\u03B5\u03BB\u03BB\u03AC\u03B4\u03B1"]},{value:"jp",label:"Japan",keywords:["nippon","\u65E5\u672C"]},{value:"nl",label:"Netherlands",keywords:["holland","nederland"]},{value:"es",label:"Spain",keywords:["espa\xF1a"]},{value:"se",label:"Sweden",keywords:["sverige"]},{value:"ch",label:"Switzerland",keywords:["schweiz","suisse","svizzera"]}];function n(l,a){let e=0;for(let i of l.label.toLowerCase())i===a[e]?.toLowerCase()&&e++;return e===a.length}var s=[{value:"contains",label:"Contains"},{value:"startsWith",label:"Starts with"},{value:"fuzzy",label:"Fuzzy"}];function c(l){l.hasChildNodes()||(l.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="contains">
          <ui-select-label>Filter</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${o(u,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${s.map(e=>`
                  <ui-select-item value="${e.value}">
                    ${e.label}
                    <ui-select-item-indicator>${o(t,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-combobox filter="contains">
        <div data-slot="stack">
          <ui-combobox-label>Country</ui-combobox-label>
          <div data-slot="row">
            <ui-combobox-input>
              <input placeholder="Try \u201Can\u201D, \u201Cswd\u201D or \u201Cdeutschland\u201D" />
            </ui-combobox-input>
            <ui-combobox-trigger>
              <button aria-label="Show countries">${o(u,{"aria-hidden":"true"}).outerHTML}</button>
            </ui-combobox-trigger>
          </div>
        </div>
        <ui-combobox-content hidden>
          <ui-combobox-empty>No countries found.</ui-combobox-empty>
          <ui-combobox-list>
            ${r.map(e=>`
                  <ui-combobox-item value="${e.value}" label="${e.label}"${e.keywords?` keywords="${e.keywords.join(",")}"`:""}>
                    ${e.label}
                    <ui-combobox-item-indicator>${o(t,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                  </ui-combobox-item>
                `).join("")}
          </ui-combobox-list>
        </ui-combobox-content>
      </ui-combobox>
    </div>
  `);let a=l.querySelector("ui-combobox");l.querySelector("ui-select").addEventListener("valuechange",e=>{let i=e.detail.value;i&&(i==="fuzzy"?a.filter=n:(a.filter=void 0,a.setAttribute("filter",String(i))))})}export{c as mount};
