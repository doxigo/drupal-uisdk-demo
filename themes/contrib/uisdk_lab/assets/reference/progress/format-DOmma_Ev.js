import"../chunks/progress-BbL1EDhW.js";var e=[{label:`Download`,value:120,max:250,format:{style:`unit`,unit:`gigabyte`}},{label:`Video render`,value:87.25,format:{style:`percent`,maximumFractionDigits:1}},{label:`Backup`,value:45,max:60,format:e=>`${60-e} min left`},{label:`Synchronisierung`,value:40,locale:`de-DE`}];function t(t){t.innerHTML=`<div data-slot="stack">${e.map(e=>`
      <ui-progress value="${e.value}" ${`max`in e?`max="${e.max}"`:``} ${`locale`in e?`locale="${e.locale}"`:``}>
        <ui-progress-label>${e.label}</ui-progress-label>
        <ui-progress-value></ui-progress-value>
        <ui-progress-track>
          <ui-progress-indicator></ui-progress-indicator>
        </ui-progress-track>
      </ui-progress>`).join(``)}</div>`,t.querySelectorAll(`ui-progress`).forEach((t,n)=>{let r=e[n];`format`in r&&(t.format=r.format)})}export{t as mount};