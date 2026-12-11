import{a as i,k as l,l as a}from"../chunks/chunk-V4LHUZ3D.js";var n=[{value:"false",label:"Non-modal"},{value:"trap-focus",label:"Trap focus"},{value:"true",label:"Modal"}],u={false:"Tab can leave, and focus leaving closes it.","trap-focus":"Tab stays inside. The page still scrolls and takes clicks.",true:"Tab stays inside. The page is inert and doesn't scroll."},c=i(l,{"aria-hidden":"true"}).outerHTML;function p(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="false">
          <ui-select-label>Modal</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${i(a,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${n.map(t=>`
                  <ui-select-item value="${t.value}">
                    ${t.label}
                    <ui-select-item-indicator>${c}</ui-select-item-indicator>
                  </ui-select-item>
                `).join("")}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-popover modal="false">
        <ui-popover-trigger>
          <button>Add Comment</button>
        </ui-popover-trigger>
        <ui-popover-content>
          <ui-popover-title>Add a comment</ui-popover-title>
          <ui-popover-description>${u.false}</ui-popover-description>
          <ui-field>
            <ui-field-label>Comment</ui-field-label>
            <ui-textarea>
              <textarea>Looks good to me.</textarea>
            </ui-textarea>
          </ui-field>
          <div data-slot="row">
            <ui-popover-close>
              <button>Cancel</button>
            </ui-popover-close>
            <ui-popover-close>
              <button data-variant="solid">Comment</button>
            </ui-popover-close>
          </div>
        </ui-popover-content>
      </ui-popover>
    </div>
  `);let s=e.querySelector("ui-popover"),r=e.querySelector("ui-popover-description");e.querySelector("ui-select").addEventListener("valuechange",t=>{let o=t.detail.value;o&&(s.setAttribute("modal",o),r.textContent=u[o])})}export{p as mount};
