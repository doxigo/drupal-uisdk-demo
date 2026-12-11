import"../chunks/select-BD3qzeJx.js";import"../chunks/popover-DJ9z5V6-.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`top`,label:`Top`},{value:`right`,label:`Right`},{value:`bottom`,label:`Bottom`},{value:`left`,label:`Left`}],i=[{value:`start`,label:`Start`},{value:`center`,label:`Center`},{value:`end`,label:`End`}],a=e(t,{"aria-hidden":`true`}).outerHTML,o=e(n,{"aria-hidden":`true`}).outerHTML;function s(e,t,n,r){return`
    <ui-select data-attribute="${e}" default-value="${n}">
      <ui-select-label>${t}</ui-select-label>
      <ui-select-trigger>
        <button>
          <ui-select-value></ui-select-value>
          ${o}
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
  `}function c(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${s(`side`,`Side`,`bottom`,r)}
        ${s(`align`,`Align`,`center`,i)}
      </div>
      <ui-popover>
        <ui-popover-trigger>
          <button>Delivery</button>
        </ui-popover-trigger>
        <ui-popover-content side="bottom" align="center" side-offset="8">
          <ui-popover-title>Delivery window</ui-popover-title>
          <ui-popover-description>Arrives Tuesday between 9 AM and noon.</ui-popover-description>
        </ui-popover-content>
      </ui-popover>
    </div>
  `;let t=e.querySelector(`ui-popover-content`);for(let n of e.querySelectorAll(`ui-select`))n.addEventListener(`valuechange`,e=>{let r=e.detail.value;typeof r==`string`&&t.setAttribute(n.dataset.attribute,r)})}export{c as mount};