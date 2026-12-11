var l=[{label:"Storage",value:120,max:250,format:{style:"unit",unit:"gigabyte"}},{label:"Budget",value:1840,max:2500,format:{style:"currency",currency:"USD",maximumFractionDigits:0}},{label:"Seats",value:18,max:25,format:a=>`${a} of 25 seats`},{label:"Auslastung",value:40,locale:"de-DE"}];function m(a){let i=l.map(e=>`
      <ui-meter value="${e.value}" ${"max"in e?`max="${e.max}"`:""} ${"locale"in e?`locale="${e.locale}"`:""}>
        <ui-meter-label>${e.label}</ui-meter-label>
        <ui-meter-value></ui-meter-value>
        <ui-meter-track>
          <ui-meter-indicator></ui-meter-indicator>
        </ui-meter-track>
      </ui-meter>`);a.hasChildNodes()||(a.innerHTML=`<div data-slot="stack">${i.join("")}</div>`),a.querySelectorAll("ui-meter").forEach((e,r)=>{let t=l[r];"format"in t&&(e.format=t.format)})}export{m as mount};
