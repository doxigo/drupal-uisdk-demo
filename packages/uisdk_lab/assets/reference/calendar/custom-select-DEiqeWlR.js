import"../chunks/select-BD3qzeJx.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import"../chunks/calendar-l5BpzIgt.js";var r=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`].map((e,t)=>({value:String(t+1).padStart(2,`0`),label:e})),i=[`2024`,`2025`,`2026`,`2027`,`2028`].map(e=>({value:e,label:e})),a=n=>n.map(n=>`
        <ui-select-item value="${n.value}">
          ${n.label}
          <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
        </ui-select-item>
      `).join(``);function o(t){t.innerHTML=`
    <ui-calendar default-month="2026-10" default-value="2026-10-16" min="2024-01-01" max="2028-12-31">
      <div data-slot="row">
        <ui-calendar-heading></ui-calendar-heading>
        <ui-select default-value="10">
          <ui-select-trigger>
            <button aria-label="Month">
              <ui-select-value></ui-select-value>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>${a(r)}</ui-select-content>
        </ui-select>
        <ui-select default-value="2026">
          <ui-select-trigger>
            <button aria-label="Year">
              <ui-select-value></ui-select-value>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>${a(i)}</ui-select-content>
        </ui-select>
      </div>
      <ui-calendar-grid>
        <ui-calendar-weekdays>
          <template><ui-calendar-weekday></ui-calendar-weekday></template>
        </ui-calendar-weekdays>
        <ui-calendar-weeks>
          <template><ui-calendar-day></ui-calendar-day></template>
        </ui-calendar-weeks>
      </ui-calendar-grid>
    </ui-calendar>
  `;let o=t.querySelector(`ui-calendar`),[s,c]=t.querySelectorAll(`ui-select`);o.addEventListener(`monthchange`,e=>{let[t,n]=e.detail.value.split(`-`);c.value=t,s.value=n}),s.addEventListener(`valuechange`,e=>{e.detail.value&&(o.month=`${o.month.split(`-`)[0]}-${e.detail.value}`)}),c.addEventListener(`valuechange`,e=>{e.detail.value&&(o.month=`${e.detail.value}-${o.month.split(`-`)[1]}`)})}export{o as mount};