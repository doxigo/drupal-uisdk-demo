import"../chunks/chunk-OYSTRGBW.js";import"../chunks/chunk-NGQIJO2I.js";import"../chunks/chunk-YW4RJHHL.js";import"../chunks/chunk-G2AT4F22.js";import"../chunks/chunk-XWGM4AEE.js";import"../chunks/chunk-JYXGYRZU.js";import"../chunks/chunk-PP22WTEI.js";import{a as n}from"../chunks/chunk-VWVEH3JG.js";import"../chunks/chunk-KITQN7FH.js";import"../chunks/chunk-XQ5OPAMS.js";import"../chunks/chunk-HCBECTZ3.js";import"../chunks/chunk-AWMS2VAZ.js";import{g as d}from"../chunks/chunk-R5T2HNMZ.js";import{a as e,j as t,m as i,n as r}from"../chunks/chunk-V4LHUZ3D.js";function p(a){let{example:u}=d(n(a)??"en-US");a.hasChildNodes()||(a.innerHTML=`
    <ui-date-picker default-value="2026-10-16">
      <div data-slot="row">
        <ui-date-picker-input><input aria-label="Due date" /></ui-date-picker-input>
        <ui-date-picker-trigger>
          <button data-variant="ghost">
            ${e(t,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-date-picker-trigger>
      </div>
      <ui-date-picker-content hidden>
        <div data-slot="row">
          <ui-calendar-previous>
            <button data-variant="ghost">
              ${e(i,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-calendar-previous>
          <ui-calendar-heading></ui-calendar-heading>
          <ui-calendar-next>
            <button data-variant="ghost">
              ${e(r,{"aria-hidden":"true"}).outerHTML}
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
      <ui-date-picker-hint>Like ${u}</ui-date-picker-hint>
    </ui-date-picker>
  `)}export{p as mount};
