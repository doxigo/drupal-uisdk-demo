import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{a as d,m as t,n as r}from"../chunks/chunk-V4LHUZ3D.js";function c(e){e.hasChildNodes()||(e.innerHTML=`
    <div>
      <ui-calendar mode="range">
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
  `);let i=e.querySelector("ui-calendar");i.addEventListener("anchorchange",a=>{n(e,a.detail.value?`Started on ${a.detail.value}`:"Range finished")}),i.addEventListener("focusedchange",a=>n(e,`Focus on ${a.detail.value}`))}export{c as mount};
