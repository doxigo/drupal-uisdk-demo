import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a as i,j as t,m as d,n as r}from"../chunks/chunk-V4LHUZ3D.js";function c(e){e.hasChildNodes()||(e.innerHTML=`
    <form data-slot="stack">
      <ui-field name="due">
        <ui-field-label>Due date</ui-field-label>
        <ui-date-picker required>
          <div data-slot="row">
            <ui-date-picker-input><input /></ui-date-picker-input>
            <ui-date-picker-trigger>
              <button data-variant="ghost">
                ${i(t,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-date-picker-trigger>
          </div>
          <ui-date-picker-content hidden>
            <div data-slot="row">
              <ui-calendar-previous>
                <button data-variant="ghost">
                  ${i(d,{"aria-hidden":"true"}).outerHTML}
                </button>
              </ui-calendar-previous>
              <ui-calendar-heading></ui-calendar-heading>
              <ui-calendar-next>
                <button data-variant="ghost">
                  ${i(r,{"aria-hidden":"true"}).outerHTML}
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
        <ui-field-description>When the invoice is due.</ui-field-description>
        <div>
          <ui-field-error match="valueMissing">Choose a due date.</ui-field-error>
        </div>
      </ui-field>
      <button type="submit">Submit</button>
    </form>
  `);let a=e.querySelector("form");a.addEventListener("submit",n=>{n.preventDefault(),u(e,`Submitted due=${new FormData(a).get("due")}`)})}export{c as mount};
