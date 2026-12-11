import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[`Designer`,`Engineer`,`Engineering manager`,`Product manager`,`Researcher`];function i(i){i.innerHTML=`
    <ui-combobox allow-custom-value>
      <div data-slot="stack">
        <ui-combobox-label>Job title</ui-combobox-label>
        <ui-combobox-input>
          <input placeholder="Type any title…" />
        </ui-combobox-input>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-empty>Press Enter to use “<span></span>”.</ui-combobox-empty>
        <ui-combobox-list>
          ${r.map(n=>`
                <ui-combobox-item value="${n}">
                  ${n}
                  <ui-combobox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
                </ui-combobox-item>
              `).join(``)}
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `;let a=i.querySelector(`ui-combobox`),o=i.querySelector(`ui-combobox-empty span`);a.addEventListener(`querychange`,e=>o.textContent=e.detail.value),a.addEventListener(`valuechange`,e=>{let{value:t,reason:r}=e.detail;n(i,`${t?`“${t}”`:`No title`} (${r})`)})}export{i as mount};