import{a as e,j as i,m as t,n as d}from"../chunks/chunk-V4LHUZ3D.js";function n(a){a.hasChildNodes()||(a.innerHTML=`
    <div lang="de">
      <ui-date-picker default-value="2026-10-16">
        <div data-slot="row">
          <ui-date-picker-input><input aria-label="F\xE4lligkeitsdatum" /></ui-date-picker-input>
          <ui-date-picker-trigger>
            <button data-variant="ghost">
              ${e(i,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-date-picker-trigger>
        </div>
        <ui-date-picker-hint></ui-date-picker-hint>
        <ui-date-picker-content hidden>
          <div data-slot="row">
            <ui-calendar-previous>
              <button data-variant="ghost">
                ${e(t,{"aria-hidden":"true"}).outerHTML}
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
        </ui-date-picker-content>
      </ui-date-picker>
    </div>
  `)}export{n as mount};
