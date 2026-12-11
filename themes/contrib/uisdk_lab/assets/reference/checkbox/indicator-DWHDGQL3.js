import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import"../chunks/checkbox-CDxhCfLY.js";var n=[{label:`Write the release notes`,done:!1},{label:`Update the changelog`,done:!0},{label:`Tag the release`,done:!1}];function r(r){r.innerHTML=`
    <div data-slot="stack">
      ${n.map(n=>`
            <label data-slot="label">
              <ui-checkbox${n.done?` default-checked`:``}>
                <ui-checkbox-indicator>
                  ${e(t,{"aria-hidden":`true`}).outerHTML}
                </ui-checkbox-indicator>
              </ui-checkbox>
              ${n.label}
            </label>
          `).join(``)}
    </div>
  `}export{r as mount};