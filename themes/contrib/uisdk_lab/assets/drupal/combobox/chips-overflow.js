import{a as b,k as t}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"ar",label:"Argentina",keywords:["rep\xFAblica argentina"]},{value:"au",label:"Australia",keywords:["oz"]},{value:"at",label:"Austria",keywords:["\xF6sterreich"]},{value:"be",label:"Belgium",keywords:["belgi\xEB","belgique"]},{value:"br",label:"Brazil",keywords:["brasil"]},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark",keywords:["danmark"]},{value:"fi",label:"Finland",keywords:["suomi"]},{value:"fr",label:"France"},{value:"de",label:"Germany",keywords:["deutschland"]},{value:"gr",label:"Greece",keywords:["hellas","\u03B5\u03BB\u03BB\u03AC\u03B4\u03B1"]},{value:"jp",label:"Japan",keywords:["nippon","\u65E5\u672C"]},{value:"nl",label:"Netherlands",keywords:["holland","nederland"]},{value:"es",label:"Spain",keywords:["espa\xF1a"]},{value:"se",label:"Sweden",keywords:["sverige"]},{value:"ch",label:"Switzerland",keywords:["schweiz","suisse","svizzera"]}],n=o=>u.find(l=>l.value===o)?.label??o;function m(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-combobox multiple default-value="fr, jp, se, de, ch">
      <div data-slot="stack">
        <ui-combobox-label>Countries</ui-combobox-label>
        <ui-combobox-chips>
          <ui-combobox-chips-overflow></ui-combobox-chips-overflow>
          <ui-combobox-input>
            <input placeholder="Add\u2026" />
          </ui-combobox-input>
        </ui-combobox-chips>
        <p data-slot="hint"></p>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No countries found.</ui-combobox-empty>
        <ui-combobox-list>
          ${u.map(e=>`
                <ui-combobox-item value="${e.value}" label="${e.label}">
                  ${e.label}
                  <ui-combobox-item-indicator>${b(t,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join("")}
        </ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">\xD7</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `);let l=o.querySelector("ui-combobox");l.itemToLabel=e=>n(e);let c=o.querySelector("p"),s=new Intl.ListFormat(document.documentElement.lang||void 0,{type:"conjunction"}),i=e=>{let a=e.map(n);c.textContent=s.format(a.length>2?[...a.slice(0,2),`${a.length-2} more`]:a)};i(["fr","jp","se","de","ch"]),l.addEventListener("valuechange",e=>i(e.detail.value))}export{m as mount};
