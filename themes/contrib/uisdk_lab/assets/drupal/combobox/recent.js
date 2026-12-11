import{a,k as b,l as t}from"../chunks/chunk-V4LHUZ3D.js";var e=[{value:"ar",label:"Argentina",keywords:["rep\xFAblica argentina"]},{value:"au",label:"Australia",keywords:["oz"]},{value:"at",label:"Austria",keywords:["\xF6sterreich"]},{value:"be",label:"Belgium",keywords:["belgi\xEB","belgique"]},{value:"br",label:"Brazil",keywords:["brasil"]},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"dk",label:"Denmark",keywords:["danmark"]},{value:"fi",label:"Finland",keywords:["suomi"]},{value:"fr",label:"France"},{value:"de",label:"Germany",keywords:["deutschland"]},{value:"gr",label:"Greece",keywords:["hellas","\u03B5\u03BB\u03BB\u03AC\u03B4\u03B1"]},{value:"jp",label:"Japan",keywords:["nippon","\u65E5\u672C"]},{value:"nl",label:"Netherlands",keywords:["holland","nederland"]},{value:"es",label:"Spain",keywords:["espa\xF1a"]},{value:"se",label:"Sweden",keywords:["sverige"]},{value:"ch",label:"Switzerland",keywords:["schweiz","suisse","svizzera"]}],u=[{type:"group",label:"Recent",items:[e[9],e[12],e[15]]}];function n(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Country</ui-combobox-label>
        <div data-slot="row">
          <ui-combobox-input>
            <input placeholder="Search countries\u2026" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show countries">${a(t,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>No countries found.</ui-combobox-empty>
        <ui-combobox-list></ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-group>
          <ui-combobox-group-label></ui-combobox-group-label>
          <ui-combobox-item>
            <ui-combobox-item-text></ui-combobox-item-text>
            <ui-combobox-item-indicator>${a(b,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
        </ui-combobox-group>
      </template>
    </ui-combobox>
  `);let l=o.querySelector("ui-combobox");l.emptyItems=u,l.announcement=i=>i.type==="results"?`${i.count} countries match`:null,l.items=e}export{n as mount};
