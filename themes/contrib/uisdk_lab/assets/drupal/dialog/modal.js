import{a,k as s,l as u}from"../chunks/chunk-V4LHUZ3D.js";var g=[{value:"true",label:"Modal"},{value:"trap-focus",label:"Trap focus"},{value:"false",label:"Non-modal"}],c={true:"The rest of the page is inert and doesn't scroll.","trap-focus":"Tab stays inside, and the page still scrolls and takes clicks.",false:"The page stays usable. Tab leaves the notes, and Escape closes them while focus is inside."},d=a(s,{"aria-hidden":"true"}).outerHTML;function h(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="false">
          <ui-select-label>Modal</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${a(u,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${g.map(t=>`
                  <ui-select-item value="${t.value}">
                    ${t.label}
                    <ui-select-item-indicator>${d}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${d}</ui-checkbox-indicator>
          </ui-checkbox>
          Close on outside press
        </label>
      </div>
      <ui-dialog modal="false">
        <ui-dialog-trigger>
          <button>Open Notes</button>
        </ui-dialog-trigger>
        <ui-dialog-content hidden>
          <div data-slot="stack">
            <ui-dialog-title>Notes</ui-dialog-title>
            <ui-dialog-description>${c.false}</ui-dialog-description>
          </div>
          <textarea aria-label="Notes">Call the printer about the proofs.</textarea>
          <div data-slot="row">
            <ui-dialog-close>
              <button data-variant="solid">Done</button>
            </ui-dialog-close>
          </div>
        </ui-dialog-content>
      </ui-dialog>
    </div>
  `);let l=e.querySelector("ui-dialog"),n=e.querySelector("ui-dialog-trigger"),r=e.querySelector("ui-dialog-description"),o=document.createElement("ui-dialog-backdrop");e.querySelector("ui-select").addEventListener("valuechange",t=>{let i=t.detail.value;i&&(l.setAttribute("modal",i),i==="true"?n.after(o):o.remove(),r.textContent=c[i])}),e.querySelector("ui-checkbox").addEventListener("checkedchange",t=>{l.setAttribute("close-on-outside-press",String(t.detail.value===!0))})}export{h as mount};
