import"../chunks/select-BD3qzeJx.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import"../chunks/dialog-B3Beeval.js";import"../chunks/checkbox-CDxhCfLY.js";var r=[{value:`true`,label:`Modal`},{value:`trap-focus`,label:`Trap focus`},{value:`false`,label:`Non-modal`}],i={true:`The rest of the page is inert and doesn't scroll.`,"trap-focus":`Tab stays inside, and the page still scrolls and takes clicks.`,false:`The page stays usable. Tab leaves the notes, and Escape closes them while focus is inside.`},a=e(t,{"aria-hidden":`true`}).outerHTML;function o(t){t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="false">
          <ui-select-label>Modal</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${r.map(e=>`
                  <ui-select-item value="${e.value}">
                    ${e.label}
                    <ui-select-item-indicator>${a}</ui-select-item-indicator>
                  </ui-select-item>
                `).join(``)}
          </ui-select-content>
        </ui-select>
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${a}</ui-checkbox-indicator>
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
            <ui-dialog-description>${i.false}</ui-dialog-description>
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
  `;let o=t.querySelector(`ui-dialog`),s=t.querySelector(`ui-dialog-trigger`),c=t.querySelector(`ui-dialog-description`),l=document.createElement(`ui-dialog-backdrop`);t.querySelector(`ui-select`).addEventListener(`valuechange`,e=>{let t=e.detail.value;t&&(o.setAttribute(`modal`,t),t===`true`?s.after(l):l.remove(),c.textContent=i[t])}),t.querySelector(`ui-checkbox`).addEventListener(`checkedchange`,e=>{o.setAttribute(`close-on-outside-press`,String(e.detail.value===!0))})}export{o as mount};