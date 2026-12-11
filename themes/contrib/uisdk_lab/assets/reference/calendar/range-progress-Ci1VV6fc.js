import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";import{log as r}from"../shared/log-DJU3a264.js";import"../chunks/calendar-l5BpzIgt.js";function i(i){i.innerHTML=`
    <div>
      <ui-calendar mode="range">
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${e(n,{"aria-hidden":`true`}).outerHTML}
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
      </ui-calendar>
    </div>
  `;let a=i.querySelector(`ui-calendar`);a.addEventListener(`anchorchange`,e=>{r(i,e.detail.value?`Started on ${e.detail.value}`:`Range finished`)}),a.addEventListener(`focusedchange`,e=>r(i,`Focus on ${e.detail.value}`))}export{i as mount};