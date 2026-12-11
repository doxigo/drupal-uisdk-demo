import{t as e}from"../chunks/date-picker-CtbGzYj0.js";import{t}from"../chunks/createElement-2t5uZz0W.js";import{t as n}from"../chunks/calendar-BeX_7Dgq.js";import{t as r}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as i}from"../chunks/chevron-right-C9isejyZ.js";function a(a){a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="christmas">Choose Christmas</button>
        <button type="button" data-action="open">Open</button>
      </div>
      <ui-date-picker default-value="2026-10-16">
        <div data-slot="row">
          <ui-date-picker-input><input aria-label="Due date" /></ui-date-picker-input>
          <ui-date-picker-trigger>
            <button data-variant="ghost">
              ${t(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-date-picker-trigger>
        </div>
        <ui-date-picker-hint></ui-date-picker-hint>
        <ui-date-picker-content hidden>
          <div data-slot="row">
            <ui-calendar-previous>
              <button data-variant="ghost">
                ${t(r,{"aria-hidden":`true`}).outerHTML}
              </button>
            </ui-calendar-previous>
            <ui-calendar-heading></ui-calendar-heading>
            <ui-calendar-next>
              <button data-variant="ghost">
                ${t(i,{"aria-hidden":`true`}).outerHTML}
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
    </div>
  `;let o=e();a.querySelector(`ui-date-picker`).controller=o,a.querySelector(`[data-action="christmas"]`).addEventListener(`click`,()=>o.setValue(`2026-12-25`)),a.querySelector(`[data-action="open"]`).addEventListener(`click`,()=>o.open())}export{a as mount};