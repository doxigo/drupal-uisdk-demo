import{a as n,y as e}from"../chunks/chunk-V4LHUZ3D.js";var o=["Composition","Installation","Styling"];function a(m){m.hasChildNodes()||(m.innerHTML=`
    <ui-command>
      <ui-command-input>
        <input aria-label="Search docs" placeholder="Search docs\u2026" />
      </ui-command-input>
      <ui-command-list>
        ${o.map(i=>`
              <ui-command-item value="${i}" label="${i}" as-child>
                <a href="#${i.toLowerCase()}">
                  <ui-command-item-text>${i}</ui-command-item-text>
                  ${n(e,{"aria-hidden":"true"}).outerHTML}
                </a>
              </ui-command-item>
            `).join("")}
      </ui-command-list>
    </ui-command>
  `)}export{a as mount};
