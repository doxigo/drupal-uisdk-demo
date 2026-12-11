import{a as e,m as n,n as d}from"../chunks/chunk-V4LHUZ3D.js";var i=["2026-10-08",{from:"2026-10-20",to:"2026-10-23"},{weekday:[0,6]}];function t(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-calendar>
      <div data-slot="row">
        <ui-calendar-previous>
          <button data-variant="ghost">
            ${e(n,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-calendar-previous>
        <ui-calendar-heading></ui-calendar-heading>
        <ui-calendar-next>
          <button data-variant="ghost">
            ${e(d,{"aria-hidden":"true"}).outerHTML}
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
  `),a.querySelector("ui-calendar").unavailable=i}export{t as mount};
