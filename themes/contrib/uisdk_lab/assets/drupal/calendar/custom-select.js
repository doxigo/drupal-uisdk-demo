import{a as l,k as r,l as i}from"../chunks/chunk-V4LHUZ3D.js";var o=["January","February","March","April","May","June","July","August","September","October","November","December"].map((e,a)=>({value:String(a+1).padStart(2,"0"),label:e})),m=["2024","2025","2026","2027","2028"].map(e=>({value:e,label:e})),c=e=>e.map(a=>`
        <ui-select-item value="${a.value}">
          ${a.label}
          <ui-select-item-indicator>${l(r,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
        </ui-select-item>
      `).join("");function h(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-calendar default-month="2026-10" default-value="2026-10-16" min="2024-01-01" max="2028-12-31">
      <div data-slot="row">
        <ui-calendar-heading></ui-calendar-heading>
        <ui-select default-value="10">
          <ui-select-trigger>
            <button aria-label="Month">
              <ui-select-value></ui-select-value>
              ${l(i,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>${c(o)}</ui-select-content>
        </ui-select>
        <ui-select default-value="2026">
          <ui-select-trigger>
            <button aria-label="Year">
              <ui-select-value></ui-select-value>
              ${l(i,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>${c(m)}</ui-select-content>
        </ui-select>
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
  `);let a=e.querySelector("ui-calendar"),[u,n]=e.querySelectorAll("ui-select");a.addEventListener("monthchange",t=>{let[d,s]=t.detail.value.split("-");n.value=d,u.value=s}),u.addEventListener("valuechange",t=>{t.detail.value&&(a.month=`${a.month.split("-")[0]}-${t.detail.value}`)}),n.addEventListener("valuechange",t=>{t.detail.value&&(a.month=`${t.detail.value}-${a.month.split("-")[1]}`)})}export{h as mount};
