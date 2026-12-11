var l=[{label:"Download",value:120,max:250,format:{style:"unit",unit:"gigabyte"}},{label:"Video render",value:87.25,format:{style:"percent",maximumFractionDigits:1}},{label:"Backup",value:45,max:60,format:a=>`${60-a} min left`},{label:"Synchronisierung",value:40,locale:"de-DE"}];function o(a){let i=l.map(e=>`
      <ui-progress value="${e.value}" ${"max"in e?`max="${e.max}"`:""} ${"locale"in e?`locale="${e.locale}"`:""}>
        <ui-progress-label>${e.label}</ui-progress-label>
        <ui-progress-value></ui-progress-value>
        <ui-progress-track>
          <ui-progress-indicator></ui-progress-indicator>
        </ui-progress-track>
      </ui-progress>`);a.hasChildNodes()||(a.innerHTML=`<div data-slot="stack">${i.join("")}</div>`),a.querySelectorAll("ui-progress").forEach((e,s)=>{let r=l[s];"format"in r&&(e.format=r.format)})}export{o as mount};
