import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{a as d,m as t,n as r}from"../chunks/chunk-V4LHUZ3D.js";function c(e){e.hasChildNodes()||(e.innerHTML=`
    <div>
      <ui-calendar default-value="2026-10-16" default-month="2026-10">
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${d(t,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${d(r,{"aria-hidden":"true"}).outerHTML}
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
  `);let i=e.querySelector("ui-calendar");i.addEventListener("valuechange",a=>{n(e,`Selected ${String(a.detail.value)} (${a.detail.reason})`)}),i.addEventListener("monthchange",a=>{n(e,`Showing ${a.detail.value} (${a.detail.reason})`)})}export{c as mount};
