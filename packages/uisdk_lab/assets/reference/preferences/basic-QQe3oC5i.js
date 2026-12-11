import{log as e}from"../shared/log-DJU3a264.js";import{r as t,t as n}from"../chunks/preferences-XsQoiTMw.js";import"../chunks/button-BCnIAjrq.js";var r=n({values:[`list`,`grid`],defaultValue:`list`,attribute:`data-view`,storage:t(`ui-sdk-preferences-view`)}),i=[{name:`Q3 roadmap.pdf`,detail:`2.4 MB`},{name:`Launch checklist.md`,detail:`12 KB`},{name:`Offsite photos`,detail:`24 items`},{name:`Brand assets.zip`,detail:`18 MB`}];function a(t){t.innerHTML=`
    <ui-preferences>
      <div data-slot="stack">
        <div data-slot="controls" role="group" aria-label="View">
          <ui-button><button type="button" data-value="list">List</button></ui-button>
          <ui-button><button type="button" data-value="grid">Grid</button></ui-button>
        </div>
        <ul data-slot="files" aria-label="Files">
          ${i.map(e=>`<li><span>${e.name}</span><span data-slot="hint">${e.detail}</span></li>`).join(``)}
        </ul>
      </div>
    </ui-preferences>
  `;let n=t.querySelector(`ui-preferences`),a=[...t.querySelectorAll(`[data-value]`)];n.preferences=[r];let o=()=>{let{value:e}=r.get();for(let t of a)t.setAttribute(`aria-pressed`,String(t.dataset.value===e))},s=n=>{let i=n.currentTarget.dataset.value;r.set(i,{reason:`press`,event:n}),e(t,`Saved the ${i} view`)},c=r.subscribe(o);o();for(let e of a)e.addEventListener(`click`,s);return()=>{c();for(let e of a)e.removeEventListener(`click`,s);n.preferences=[]}}export{a as mount};