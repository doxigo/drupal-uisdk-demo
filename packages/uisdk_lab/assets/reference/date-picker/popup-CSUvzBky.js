import"../chunks/date-picker-CtbGzYj0.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/calendar-BeX_7Dgq.js";import{t as n}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as r}from"../chunks/chevron-right-C9isejyZ.js";import{log as i}from"../shared/log-DJU3a264.js";var a=0;function o(o){let s=`date-picker-popup-${++a}`;o.innerHTML=`
    <div data-slot="stack">
      <ui-date-picker default-open="false" presentation="auto" container="#${s}-container">
        <div data-slot="row" id="${s}-anchor">
          <ui-date-picker-input><input aria-label="Due date" /></ui-date-picker-input>
          <ui-date-picker-trigger>
            <button data-variant="ghost">
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-date-picker-trigger>
        </div>
        <ui-date-picker-hint></ui-date-picker-hint>
        <ui-date-picker-content hidden anchor="#${s}-anchor" side-offset="6" collision-padding="16" keep-mounted>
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
        </ui-date-picker-content>
      </ui-date-picker>
      <div id="${s}-container"></div>
    </div>
  `;let c=o.querySelector(`ui-date-picker`);c.addEventListener(`openchange`,e=>{i(o,`${e.detail.value?`Opened`:`Closed`} (${e.detail.reason})`)}),c.addEventListener(`openchangecomplete`,e=>{e.detail.value||i(o,`Finished closing`)}),c.addEventListener(`monthchange`,e=>{i(o,`Showing ${e.detail.value} (${e.detail.reason})`)})}export{o as mount};