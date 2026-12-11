import"../chunks/meter-C69hZCoa.js";var e=[{label:`Storage`,value:120,max:250,format:{style:`unit`,unit:`gigabyte`}},{label:`Budget`,value:1840,max:2500,format:{style:`currency`,currency:`USD`,maximumFractionDigits:0}},{label:`Seats`,value:18,max:25,format:e=>`${e} of 25 seats`},{label:`Auslastung`,value:40,locale:`de-DE`}];function t(t){t.innerHTML=`<div data-slot="stack">${e.map(e=>`
      <ui-meter value="${e.value}" ${`max`in e?`max="${e.max}"`:``} ${`locale`in e?`locale="${e.locale}"`:``}>
        <ui-meter-label>${e.label}</ui-meter-label>
        <ui-meter-value></ui-meter-value>
        <ui-meter-track>
          <ui-meter-indicator></ui-meter-indicator>
        </ui-meter-track>
      </ui-meter>`).join(``)}</div>`,t.querySelectorAll(`ui-meter`).forEach((t,n)=>{let r=e[n];`format`in r&&(t.format=r.format)})}export{t as mount};