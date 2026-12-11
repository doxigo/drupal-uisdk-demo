import"../chunks/select-BD3qzeJx.js";import{t as e}from"../chunks/toast-o-oI4DEt.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import{t as r}from"../chunks/chevron-down-DEpoDgUF.js";import"../chunks/toast-DF_pQH4c.js";var i=[{value:`top`,label:`Top`},{value:`bottom`,label:`Bottom`}],a=[{value:`start`,label:`Start`},{value:`center`,label:`Center`},{value:`end`,label:`End`}],o=t(n,{"aria-hidden":`true`}).outerHTML,s=t(r,{"aria-hidden":`true`}).outerHTML;function c(e,t,n,r){return`
    <ui-select data-attribute="${e}" default-value="${n}">
      <ui-select-label>${t}</ui-select-label>
      <ui-select-trigger>
        <button>
          <ui-select-value></ui-select-value>
          ${s}
        </button>
      </ui-select-trigger>
      <ui-select-content hidden>
        ${r.map(e=>`
              <ui-select-item value="${e.value}">
                ${e.label}
                <ui-select-item-indicator>${o}</ui-select-item-indicator>
              </ui-select-item>
            `).join(``)}
      </ui-select-content>
    </ui-select>
  `}function l(t){let n=e();t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${c(`side`,`Side`,`bottom`,i)}
        ${c(`align`,`Align`,`end`,a)}
      </div>
      <button>Create Event</button>
      <ui-toast-region side="bottom" align="end">
        <template>
          <ui-toast>
            <div data-slot="stack">
              <ui-toast-title></ui-toast-title>
              <ui-toast-description></ui-toast-description>
            </div>
          </ui-toast>
        </template>
      </ui-toast-region>
    </div>
  `;let r=t.querySelector(`ui-toast-region`);r.toaster=n;for(let e of t.querySelectorAll(`ui-select`))e.addEventListener(`valuechange`,t=>{let n=t.detail.value;typeof n==`string`&&r.setAttribute(e.dataset.attribute,n)});return t.querySelector(`[data-slot='controls'] + button`).addEventListener(`click`,()=>n(`Event created`,{description:`Friday, June 12 at 10:00 AM`})),()=>{n.dismiss()}}export{l as mount};