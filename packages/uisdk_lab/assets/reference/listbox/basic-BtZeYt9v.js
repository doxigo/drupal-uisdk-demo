import"../chunks/field-Kum7hauH.js";import"../chunks/listbox-B_BUZTYI.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";var n=[{value:`comments`,label:`Comments`},{value:`mentions`,label:`Mentions`},{value:`reactions`,label:`Reactions`},{value:`sign-ins`,label:`New sign-ins`},{value:`billing`,label:`Billing`}];function r(r){r.innerHTML=`
    <ui-field>
      <ui-field-label>Email me about</ui-field-label>
      <ui-listbox multiple activation="automatic" default-value="mentions">
        ${n.map(n=>`
              <ui-listbox-item value="${n.value}">
                ${n.label}
                <ui-listbox-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-listbox-item-indicator>
              </ui-listbox-item>`).join(``)}
      </ui-listbox>
      <ui-field-description>Hold Shift to select a range, or Ctrl or ⌘ to add one.</ui-field-description>
    </ui-field>
  `}export{r as mount};