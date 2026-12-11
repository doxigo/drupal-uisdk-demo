import{T as d,a as e,k as l}from"../chunks/chunk-V4LHUZ3D.js";var c=[{value:"photos",label:"Photos"},{value:"documents",label:"Documents"},{value:"messages",label:"Messages"}],i=[{value:"desktop",label:"Desktop",disabled:!0},{value:"projects",label:"Projects",disabled:!1},{value:"downloads",label:"Downloads",disabled:!1}];function t(o){o.hasChildNodes()||(o.innerHTML=`
    <div data-slot="stack">
      <div data-slot="stack">
        <h3 id="disabled-backups">Backups</h3>
        <p data-slot="hint">Managed by your organization.</p>
        <ui-checkbox-group aria-labelledby="disabled-backups" default-value="photos,documents" disabled>
          ${c.map(a=>`
                <label data-slot="label">
                  <ui-checkbox value="${a.value}">
                    <ui-checkbox-indicator>
                      ${e(l,{"aria-hidden":"true"}).outerHTML}
                    </ui-checkbox-indicator>
                  </ui-checkbox>
                  ${a.label}
                </label>
              `).join("")}
        </ui-checkbox-group>
      </div>
      <div data-slot="stack">
        <h3 id="disabled-folders">Sync folders</h3>
        <ui-checkbox-group
          aria-labelledby="disabled-folders"
          default-value="desktop"
          all-values="${i.map(a=>a.value).join(",")}"
        >
          <label data-slot="label">
            <ui-checkbox parent>
              <ui-checkbox-indicator>
                ${e(l,{"aria-hidden":"true"}).outerHTML}
                ${e(d,{"aria-hidden":"true"}).outerHTML}
              </ui-checkbox-indicator>
            </ui-checkbox>
            Select all
          </label>
          <div data-slot="stack">
            ${i.map(a=>`
                  <label data-slot="label">
                    <ui-checkbox value="${a.value}"${a.disabled?" disabled":""}>
                      <ui-checkbox-indicator>
                        ${e(l,{"aria-hidden":"true"}).outerHTML}
                      </ui-checkbox-indicator>
                    </ui-checkbox>
                    ${a.label}
                  </label>
                `).join("")}
          </div>
        </ui-checkbox-group>
      </div>
    </div>
  `)}export{t as mount};
