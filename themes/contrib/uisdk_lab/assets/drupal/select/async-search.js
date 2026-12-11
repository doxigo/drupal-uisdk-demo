import{a as b}from"../chunks/chunk-KJFMLJ34.js";import{a as c,k as o,l as d}from"../chunks/chunk-V4LHUZ3D.js";var m=[{value:"ar",label:"Argentina"},{value:"au",label:"Australia"},{value:"at",label:"Austria"},{value:"be",label:"Belgium"},{value:"br",label:"Brazil"},{value:"ca",label:"Canada"},{value:"cl",label:"Chile"},{value:"cn",label:"China"},{value:"dk",label:"Denmark"},{value:"fi",label:"Finland"},{value:"fr",label:"France"},{value:"de",label:"Germany"},{value:"gr",label:"Greece"},{value:"in",label:"India"},{value:"ie",label:"Ireland"},{value:"it",label:"Italy"},{value:"jp",label:"Japan"},{value:"mx",label:"Mexico"},{value:"nl",label:"Netherlands"},{value:"no",label:"Norway"},{value:"pt",label:"Portugal"},{value:"es",label:"Spain"},{value:"se",label:"Sweden"},{value:"ch",label:"Switzerland"}];function v(e,{signal:t,page:u}){return new Promise((r,a)=>{let n=setTimeout(()=>{let s=e.trim().toLowerCase(),l=m.filter(i=>i.label.toLowerCase().includes(s));r({items:l.slice(u*6,u*6+6),hasMore:l.length>u*6+6})},400);t.addEventListener("abort",()=>{clearTimeout(n),a(t.reason)})})}function y(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Country</ui-field-label>
      <ui-select filter="false" placeholder="Select a country">
        <ui-select-trigger>
          <button>
            <ui-select-value></ui-select-value>
            ${c(d,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-select-trigger>
        <ui-select-content>
          <ui-select-input>
            <input aria-label="Search countries" placeholder="Search countries\u2026" />
          </ui-select-input>
          <ui-select-empty></ui-select-empty>
          <ui-select-list></ui-select-list>
          <ui-select-status></ui-select-status>
        </ui-select-content>
        <template>
          <ui-select-item>
            <ui-select-item-indicator>${c(o,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
          </ui-select-item>
        </template>
      </ui-select>
    </ui-field>
  `);let t=e.querySelector("ui-select"),u=e.querySelector("ui-select-empty"),r=e.querySelector("ui-select-status"),a=b(v,{immediate:!0}),n="",s=()=>{let{items:l,status:i}=a.getState();t.items=l,t.setAttribute("status",i),u.textContent=i==="loading"?"":`No countries match \u201C${n}\u201D.`,r.textContent=i==="loading"?"Loading\u2026":i==="error"?"Couldn't load countries.":`${l.length} shown`};a.subscribe(s),s(),t.addEventListener("querychange",l=>{n=l.detail.value,a.setQuery(n),s()}),t.addEventListener("loadmore",()=>a.loadMore())}export{y as mount};
