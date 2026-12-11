import{a as t,j as n,m as r,n as u}from"../chunks/chunk-V4LHUZ3D.js";function c(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-date-picker mode="range" default-month="2026-10" dismissible="false">
      <div data-slot="row">
        <ui-date-picker-input><input aria-label="Check in" placeholder="Check in" /></ui-date-picker-input>
        <span data-slot="hint">\u2013</span>
        <ui-date-picker-input end><input aria-label="Check out" placeholder="Check out" /></ui-date-picker-input>
        <ui-date-picker-trigger>
          <button data-variant="ghost">
            ${t(n,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-date-picker-trigger>
      </div>
      <ui-date-picker-content hidden>
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${t(r,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${t(u,{"aria-hidden":"true"}).outerHTML}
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
  `);let e=a.querySelector("ui-date-picker"),i=a.querySelector('[role="alert"]');e.addEventListener("valuechange",d=>{i.hidden=!0,d.detail.value===null?e.setAttribute("dismissible","false"):e.removeAttribute("dismissible")}),e.addEventListener("dismissattempt",()=>i.hidden=!1),e.addEventListener("openchange",d=>{d.detail.value&&(i.hidden=!0)})}export{c as mount};
