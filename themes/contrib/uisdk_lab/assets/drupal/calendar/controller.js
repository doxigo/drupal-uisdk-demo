import{a as l}from"../chunks/chunk-5ATPC6II.js";import{f as o}from"../chunks/chunk-R5T2HNMZ.js";import{a as t,m as r,n as i}from"../chunks/chunk-V4LHUZ3D.js";function m(a){a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button" data-action="christmas">Go to Christmas</button>
        <button type="button" data-action="today">Today</button>
      </div>
      <ui-calendar default-value="2026-10-16" default-month="2026-10">
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${t(r,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${t(i,{"aria-hidden":"true"}).outerHTML}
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
  `);let e=l();a.querySelector("ui-calendar").controller=e;let n=d=>{e.setValue(d),e.focus(d)};a.querySelector('[data-action="christmas"]').addEventListener("click",()=>n("2026-12-25")),a.querySelector('[data-action="today"]').addEventListener("click",()=>n(o()))}export{m as mount};
