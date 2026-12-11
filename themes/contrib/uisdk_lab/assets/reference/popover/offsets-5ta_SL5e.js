import"../chunks/select-BD3qzeJx.js";import"../chunks/popover-DJ9z5V6-.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{attribute:`side-offset`,label:`Side offset`,value:`8`,values:[`4`,`8`,`16`,`24`]},{attribute:`align-offset`,label:`Align offset`,value:`0`,values:[`-16`,`0`,`16`]},{attribute:`collision-padding`,label:`Collision padding`,value:`8`,values:[`8`,`24`,`48`]}],i=e(t,{"aria-hidden":`true`}).outerHTML,a=e(n,{"aria-hidden":`true`}).outerHTML;function o(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${r.map(e=>`
              <ui-select data-attribute="${e.attribute}" default-value="${e.value}">
                <ui-select-label>${e.label}</ui-select-label>
                <ui-select-trigger>
                  <button>
                    <ui-select-value></ui-select-value>
                    ${a}
                  </button>
                </ui-select-trigger>
                <ui-select-content hidden>
                  ${e.values.map(e=>`
                        <ui-select-item value="${e}">
                          ${e}px
                          <ui-select-item-indicator>${i}</ui-select-item-indicator>
                        </ui-select-item>
                      `).join(``)}
                </ui-select-content>
              </ui-select>
            `).join(``)}
      </div>
      <ui-popover>
        <ui-popover-trigger>
          <button>Delivery</button>
        </ui-popover-trigger>
        <ui-popover-content align="start" side-offset="8" align-offset="0" collision-padding="8">
          <ui-popover-title>Delivery window</ui-popover-title>
          <ui-popover-description>Arrives Tuesday between 9 AM and noon.</ui-popover-description>
        </ui-popover-content>
      </ui-popover>
    </div>
  `;let t=e.querySelector(`ui-popover-content`);for(let n of e.querySelectorAll(`ui-select`))n.addEventListener(`valuechange`,e=>{let r=e.detail.value;typeof r==`string`&&t.setAttribute(n.dataset.attribute,r)})}export{o as mount};