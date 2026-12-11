import"../chunks/menu-DH5cIJYy.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/ellipsis-Djn32hEO.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{name:`Roadmap.pdf`,size:`2.4 MB`},{name:`Budget.xlsx`,size:`860 KB`},{name:`Team photo.jpg`,size:`5.1 MB`}],i=0;function a(a){let o=`file-actions-${++i}`;a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button>Open ${r[0].name} Actions</button>
      </div>
      <ul data-slot="list"></ul>
      <ui-menu id="${o}">
        <ui-menu-content align="end">
          <ui-menu-group>
            <ui-menu-group-label></ui-menu-group-label>
            <ui-menu-item value="open">Open</ui-menu-item>
            <ui-menu-item value="rename">Rename</ui-menu-item>
            <ui-menu-item value="duplicate">Duplicate</ui-menu-item>
          </ui-menu-group>
          <ui-menu-separator></ui-menu-separator>
          <ui-menu-item value="delete">Delete</ui-menu-item>
        </ui-menu-content>
      </ui-menu>
    </div>
  `;let s=a.querySelector(`ui-menu`),c=a.querySelector(`ui-menu-group-label`);for(let n of r){let r=document.createElement(`li`);r.dataset.slot=`row`,r.innerHTML=`${n.name}<span data-slot="hint">${n.size}</span>`;let i=Object.assign(document.createElement(`ui-menu-trigger`),{payload:n});i.setAttribute(`for`,o),i.innerHTML=`
      <button data-variant="ghost" data-size="sm" aria-label="Actions for ${n.name}">
        ${e(t,{"aria-hidden":`true`}).outerHTML}
      </button>
    `,r.append(i),a.querySelector(`ul`).append(r)}s.addEventListener(`payloadchange`,e=>{let t=e.detail.value;c.textContent=t?.name??``}),s.addEventListener(`action`,e=>{let{value:t}=e.detail;n(a,`${t} ${s.api.getPayload()?.name}`)});let l=a.querySelector(`[data-slot="controls"] button`);l.addEventListener(`click`,async()=>{let e=await s.api.open({payload:r[0],anchor:l});n(a,`Closed with ${e.reason}`)})}export{a as mount};