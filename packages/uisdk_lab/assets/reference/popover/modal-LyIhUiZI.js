import"../chunks/select-BD3qzeJx.js";import"../chunks/field-hx8J33oV.js";import"../chunks/popover-DJ9z5V6-.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import"../chunks/textarea-BrDihSkd.js";var r=[{value:`false`,label:`Non-modal`},{value:`trap-focus`,label:`Trap focus`},{value:`true`,label:`Modal`}],i={false:`Tab can leave, and focus leaving closes it.`,"trap-focus":`Tab stays inside. The page still scrolls and takes clicks.`,true:`Tab stays inside. The page is inert and doesn't scroll.`},a=e(t,{"aria-hidden":`true`}).outerHTML;function o(t){t.innerHTML=`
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
      </div>
      <ui-popover modal="false">
        <ui-popover-trigger>
          <button>Add Comment</button>
        </ui-popover-trigger>
        <ui-popover-content>
          <ui-popover-title>Add a comment</ui-popover-title>
          <ui-popover-description>${i.false}</ui-popover-description>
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
  `;let o=t.querySelector(`ui-popover`),s=t.querySelector(`ui-popover-description`);t.querySelector(`ui-select`).addEventListener(`valuechange`,e=>{let t=e.detail.value;t&&(o.setAttribute(`modal`,t),s.textContent=i[t])})}export{o as mount};