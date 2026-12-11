import"../chunks/date-picker-CtbGzYj0.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/calendar-BeX_7Dgq.js";import{t as n}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as r}from"../chunks/chevron-right-C9isejyZ.js";var i=0;function a(a){let o=`date-picker-range-${++i}`;a.innerHTML=`
    <ui-date-picker mode="range" months="2" month-format="short" default-value="2026-10-12,2026-10-16">
      <div data-slot="row" id="${o}-field">
        <ui-date-picker-input><input aria-label="Check in" placeholder="Check in" /></ui-date-picker-input>
        <span data-slot="hint">–</span>
        <ui-date-picker-input end><input aria-label="Check out" placeholder="Check out" /></ui-date-picker-input>
        <ui-date-picker-trigger>
          <button data-variant="ghost">
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-date-picker-trigger>
      </div>
      <ui-date-picker-content hidden anchor="#${o}-field" align="center">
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
        <div data-slot="row">
          <ui-calendar-grid>
            <ui-calendar-weekdays>
              <template><ui-calendar-weekday></ui-calendar-weekday></template>
            </ui-calendar-weekdays>
            <ui-calendar-weeks>
              <template><ui-calendar-day></ui-calendar-day></template>
            </ui-calendar-weeks>
          </ui-calendar-grid>
          <ui-calendar-grid offset="1">
            <ui-calendar-weekdays>
              <template><ui-calendar-weekday></ui-calendar-weekday></template>
            </ui-calendar-weekdays>
            <ui-calendar-weeks>
              <template><ui-calendar-day></ui-calendar-day></template>
            </ui-calendar-weeks>
          </ui-calendar-grid>
        </div>
      </ui-date-picker-content>
    </ui-date-picker>
  `}export{a as mount};