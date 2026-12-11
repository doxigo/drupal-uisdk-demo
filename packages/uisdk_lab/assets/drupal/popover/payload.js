import{a as l}from"../chunks/chunk-M6JXTHZX.js";var c=["Admin","Editor","Viewer"],v=0;function g(o){let s=`member-editor-${++v}`,r=[{name:"Hollis Grant",role:"Owner"},{name:"In\xE8s Moreau",role:"Editor"},{name:"Kofi Mensah",role:"Viewer"},{name:"Wren Takahashi",role:"Viewer"}];o.hasChildNodes()||(o.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Edit Newest Member</button>
      </div>
      <ul data-slot="list"></ul>
      <ui-popover id="${s}">
        <ui-popover-content align="end" side-offset="8">
          <ui-popover-title></ui-popover-title>
          <ui-popover-description>Roles decide what they can change.</ui-popover-description>
          <form data-slot="stack" method="dialog">
            <ui-field>
              <ui-field-label>Role</ui-field-label>
              <select name="role">
                ${c.map(e=>`<option>${e}</option>`).join("")}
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
  `);let n=o.querySelector("ui-popover"),i=o.querySelector("form"),m=o.querySelector("ul"),d=new Map;for(let e of r){let t=document.createElement("li");t.dataset.slot="row",t.innerHTML=`${e.name}<span data-slot="hint">${e.role}</span>`;let a=Object.assign(document.createElement("ui-popover-trigger"),{payload:e});a.setAttribute("for",s),a.toggleAttribute("disabled",e.role==="Owner"),a.innerHTML=`<button aria-label="Edit ${e.name}" data-size="sm" data-variant="ghost">Edit</button>`,t.append(a),d.set(e,t),m.append(t)}let u=e=>{o.querySelector("ui-popover-title").textContent=e?.name??"",i.querySelector("select").value=e?.role??""};n.addEventListener("payloadchange",e=>{let t=e.detail.value;u(t),t&&l(o,`Editing ${t.name}`)}),n.addEventListener("openchange",e=>{e.detail.value&&u(n.api.getPayload())}),i.addEventListener("submit",e=>{let t=n.api.getPayload();e.submitter.value!=="save"||!t||(t.role=String(new FormData(i).get("role")),d.get(t).querySelector("span").textContent=t.role)});let p=o.querySelector("[data-slot=controls] button");p.addEventListener("click",async()=>{let e=await n.api.open({payload:r[r.length-1],anchor:p});l(o,`Closed (${e.reason}), returned ${e.returnValue??"nothing"}`)})}export{g as mount};
