import"../chunks/command-7W_rGIe2.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";var t=[[`path`,{d:`M20 4v7a4 4 0 0 1-4 4H4`}],[`path`,{d:`m9 10-5 5 5 5`}]],n=[`Composition`,`Installation`,`Styling`];function r(r){r.innerHTML=`
    <ui-command>
      <ui-command-input>
        <input aria-label="Search docs" placeholder="Search docs…" />
      </ui-command-input>
      <ui-command-list>
        ${n.map(n=>`
              <ui-command-item value="${n}" label="${n}" as-child>
                <a href="#${n.toLowerCase()}">
                  <ui-command-item-text>${n}</ui-command-item-text>
                  ${e(t,{"aria-hidden":`true`}).outerHTML}
                </a>
              </ui-command-item>
            `).join(``)}
      </ui-command-list>
    </ui-command>
  `}export{r as mount};