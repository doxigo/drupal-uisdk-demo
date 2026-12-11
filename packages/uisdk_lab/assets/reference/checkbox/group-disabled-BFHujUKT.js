import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/minus-CVcr7ea5.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{value:`photos`,label:`Photos`},{value:`documents`,label:`Documents`},{value:`messages`,label:`Messages`}],i=[{value:`desktop`,label:`Desktop`,disabled:!0},{value:`projects`,label:`Projects`,disabled:!1},{value:`downloads`,label:`Downloads`,disabled:!1}];function a(a){a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="stack">
        <h3 id="disabled-backups">Backups</h3>
        <p data-slot="hint">Managed by your organization.</p>
        <ui-checkbox-group aria-labelledby="disabled-backups" default-value="photos,documents" disabled>
          ${r.map(n=>`
                <label data-slot="label">
                  <ui-checkbox value="${n.value}">
                    <ui-checkbox-indicator>
                      ${e(t,{"aria-hidden":`true`}).outerHTML}
                    </ui-checkbox-indicator>
                  </ui-checkbox>
                  ${n.label}
                </label>
              `).join(``)}
        </ui-checkbox-group>
      </div>
      <div data-slot="stack">
        <h3 id="disabled-folders">Sync folders</h3>
        <ui-checkbox-group
          aria-labelledby="disabled-folders"
          default-value="desktop"
          all-values="${i.map(e=>e.value).join(`,`)}"
        >
          <label data-slot="label">
            <ui-checkbox parent>
              <ui-checkbox-indicator>
                ${e(t,{"aria-hidden":`true`}).outerHTML}
                ${e(n,{"aria-hidden":`true`}).outerHTML}
              </ui-checkbox-indicator>
            </ui-checkbox>
            Select all
          </label>
          <div data-slot="stack">
            ${i.map(n=>`
                  <label data-slot="label">
                    <ui-checkbox value="${n.value}"${n.disabled?` disabled`:``}>
                      <ui-checkbox-indicator>
                        ${e(t,{"aria-hidden":`true`}).outerHTML}
                      </ui-checkbox-indicator>
                    </ui-checkbox>
                    ${n.label}
                  </label>
                `).join(``)}
          </div>
        </ui-checkbox-group>
      </div>
    </div>
  `}export{a as mount};