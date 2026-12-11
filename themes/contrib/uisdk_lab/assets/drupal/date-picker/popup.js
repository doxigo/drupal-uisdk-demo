import{a as d}from"../chunks/chunk-M6JXTHZX.js";import{a as t,j as r,m as u,n as c}from"../chunks/chunk-V4LHUZ3D.js";var o=0;function s(a){let i=`date-picker-popup-${++o}`;a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="stack">
      <ui-date-picker default-open="false" presentation="auto" container="#${i}-container">
        <div data-slot="row" id="${i}-anchor">
          <ui-date-picker-input><input aria-label="Due date" /></ui-date-picker-input>
          <ui-date-picker-trigger>
            <button data-variant="ghost">
              ${t(r,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-date-picker-trigger>
        </div>
        <ui-date-picker-hint></ui-date-picker-hint>
        <ui-date-picker-content hidden anchor="#${i}-anchor" side-offset="6" collision-padding="16" keep-mounted>
          <div data-slot="row">
            <ui-calendar-previous>
              <button data-variant="ghost">
                ${t(u,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-calendar-previous>
            <ui-calendar-heading></ui-calendar-heading>
            <ui-calendar-next>
              <button data-variant="ghost">
                ${t(c,{"aria-hidden":"true"}).outerHTML}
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
      <div id="${i}-container"></div>
    </div>
  `);let n=a.querySelector("ui-date-picker");n.addEventListener("openchange",e=>{d(a,`${e.detail.value?"Opened":"Closed"} (${e.detail.reason})`)}),n.addEventListener("openchangecomplete",e=>{e.detail.value||d(a,"Finished closing")}),n.addEventListener("monthchange",e=>{d(a,`Showing ${e.detail.value} (${e.detail.reason})`)})}export{s as mount};
