import"../chunks/field-hx8J33oV.js";import"../chunks/popover-DJ9z5V6-.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[`Admin`,`Editor`,`Viewer`],n=0;function r(r){let i=`member-editor-${++n}`,a=[{name:`Hollis Grant`,role:`Owner`},{name:`Inès Moreau`,role:`Editor`},{name:`Kofi Mensah`,role:`Viewer`},{name:`Wren Takahashi`,role:`Viewer`}];r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Edit Newest Member</button>
      </div>
      <ul data-slot="list"></ul>
      <ui-popover id="${i}">
        <ui-popover-content align="end" side-offset="8">
          <ui-popover-title></ui-popover-title>
          <ui-popover-description>Roles decide what they can change.</ui-popover-description>
          <form data-slot="stack" method="dialog">
            <ui-field>
              <ui-field-label>Role</ui-field-label>
              <select name="role">
                ${t.map(e=>`<option>${e}</option>`).join(``)}
              </select>
            </ui-field>
            <div data-slot="row">
              <button type="submit" value="cancel" formnovalidate>Cancel</button>
              <button type="submit" value="save" data-variant="solid">Save</button>
            </div>
          </form>
        </ui-popover-content>
      </ui-popover>
    </div>
  `;let o=r.querySelector(`ui-popover`),s=r.querySelector(`form`),c=r.querySelector(`ul`),l=/* @__PURE__ */ new Map;for(let e of a){let t=document.createElement(`li`);t.dataset.slot=`row`,t.innerHTML=`${e.name}<span data-slot="hint">${e.role}</span>`;let n=Object.assign(document.createElement(`ui-popover-trigger`),{payload:e});n.setAttribute(`for`,i),n.toggleAttribute(`disabled`,e.role===`Owner`),n.innerHTML=`<button aria-label="Edit ${e.name}" data-size="sm" data-variant="ghost">Edit</button>`,t.append(n),l.set(e,t),c.append(t)}let u=e=>{r.querySelector(`ui-popover-title`).textContent=e?.name??``,s.querySelector(`select`).value=e?.role??``};o.addEventListener(`payloadchange`,t=>{let n=t.detail.value;u(n),n&&e(r,`Editing ${n.name}`)}),o.addEventListener(`openchange`,e=>{e.detail.value&&u(o.api.getPayload())}),s.addEventListener(`submit`,e=>{let t=o.api.getPayload();e.submitter.value===`save`&&t&&(t.role=String(new FormData(s).get(`role`)),l.get(t).querySelector(`span`).textContent=t.role)});let d=r.querySelector(`[data-slot=controls] button`);d.addEventListener(`click`,async()=>{let t=await o.api.open({payload:a[a.length-1],anchor:d});e(r,`Closed (${t.reason}), returned ${t.returnValue??`nothing`}`)})}export{r as mount};