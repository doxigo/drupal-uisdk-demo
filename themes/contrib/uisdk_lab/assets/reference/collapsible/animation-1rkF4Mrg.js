import"../chunks/collapsible-871BqEzA.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[`Search now matches file contents, not only names.`,`Shared links remember the folder they were opened from.`,`Uploads resume after the connection drops.`];function i(i){i.innerHTML=`
    <ui-collapsible data-variant="card">
      <ui-collapsible-trigger>
        <button type="button" aria-expanded="false">
          <span data-slot="stack">
            <span>Release notes</span>
            <span data-slot="hint">Version 2.4, released October 28</span>
          </span>
          ${e(t,{"aria-hidden":`true`}).outerHTML}
        </button>
      </ui-collapsible-trigger>
      <ui-collapsible-panel hidden>
        <ul>
          ${r.map(e=>`<li>${e}</li>`).join(``)}
        </ul>
      </ui-collapsible-panel>
    </ui-collapsible>
  `,i.querySelector(`ui-collapsible`).addEventListener(`openchangecomplete`,e=>{n(i,e.detail.value?`Finished opening`:`Finished closing`)})}export{i as mount};