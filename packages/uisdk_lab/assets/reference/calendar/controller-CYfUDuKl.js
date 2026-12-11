import{a as e}from"../chunks/format-DiirAXeV.js";import{a as t}from"../chunks/calendar-DmoHRuXK.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";import{t as r}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as i}from"../chunks/chevron-right-C9isejyZ.js";import"../chunks/calendar-l5BpzIgt.js";function a(a){a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="christmas">Go to Christmas</button>
        <button type="button" data-action="today">Today</button>
      </div>
      <ui-calendar default-value="2026-10-16" default-month="2026-10">
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${n(r,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${n(i,{"aria-hidden":`true`}).outerHTML}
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
  `;let o=t();a.querySelector(`ui-calendar`).controller=o;let s=e=>{o.setValue(e),o.focus(e)};a.querySelector(`[data-action="christmas"]`).addEventListener(`click`,()=>s(`2026-12-25`)),a.querySelector(`[data-action="today"]`).addEventListener(`click`,()=>s(e()))}export{a as mount};