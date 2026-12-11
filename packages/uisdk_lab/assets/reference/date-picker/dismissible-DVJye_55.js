import"../chunks/date-picker-CtbGzYj0.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/calendar-BeX_7Dgq.js";import{t as n}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as r}from"../chunks/chevron-right-C9isejyZ.js";function i(i){i.innerHTML=`
    <ui-date-picker mode="range" default-month="2026-10" dismissible="false">
      <div data-slot="row">
        <ui-date-picker-input><input aria-label="Check in" placeholder="Check in" /></ui-date-picker-input>
        <span data-slot="hint">–</span>
        <ui-date-picker-input end><input aria-label="Check out" placeholder="Check out" /></ui-date-picker-input>
        <ui-date-picker-trigger>
          <button data-variant="ghost">
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-date-picker-trigger>
      </div>
      <ui-date-picker-content hidden>
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${e(r,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-calendar-next>
        </div>
        <ui-calendar-grid>
          <ui-calendar-weekdays>
            <template><ui-calendar-weekday></ui-calendar-weekday></template>
          </ui-calendar-weekdays>
          <ui-calendar-weeks>
            <template><ui-calendar-day></ui-calendar-day></template>
          </ui-calendar-weeks>
        </ui-calendar-grid>
        <p data-slot="hint" role="alert" hidden>Pick a check-out date to finish your stay.</p>
      </ui-date-picker-content>
    </ui-date-picker>
  `;let a=i.querySelector(`ui-date-picker`),o=i.querySelector(`[role="alert"]`);a.addEventListener(`valuechange`,e=>{o.hidden=!0,e.detail.value===null?a.setAttribute(`dismissible`,`false`):a.removeAttribute(`dismissible`)}),a.addEventListener(`dismissattempt`,()=>o.hidden=!1),a.addEventListener(`openchange`,e=>{e.detail.value&&(o.hidden=!0)})}export{i as mount};