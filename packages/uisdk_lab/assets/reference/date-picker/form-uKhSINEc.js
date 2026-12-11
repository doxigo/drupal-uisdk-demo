import"../chunks/field-hx8J33oV.js";import"../chunks/date-picker-CtbGzYj0.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/calendar-BeX_7Dgq.js";import{t as n}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as r}from"../chunks/chevron-right-C9isejyZ.js";import{log as i}from"../shared/log-DJU3a264.js";function a(a){a.innerHTML=`
    <form data-slot="stack">
      <ui-field name="due">
        <ui-field-label>Due date</ui-field-label>
        <ui-date-picker required>
          <div data-slot="row">
            <ui-date-picker-input><input /></ui-date-picker-input>
            <ui-date-picker-trigger>
              <button data-variant="ghost">
                ${e(t,{"aria-hidden":`true`}).outerHTML}
              </button>
            </ui-date-picker-trigger>
          </div>
          <ui-date-picker-content hidden>
            <div data-slot="row">
              <ui-calendar-previous>
                <button data-variant="ghost">
                  ${e(n,{"aria-hidden":`true`}).outerHTML}
                </button>
              </ui-calendar-previous>
              <ui-calendar-heading></ui-calendar-heading>
              <ui-calendar-next>
                <button data-variant="ghost">
                  ${e(r,{"aria-hidden":`true`}).outerHTML}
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
  `;let o=a.querySelector(`form`);o.addEventListener(`submit`,e=>{e.preventDefault(),i(a,`Submitted due=${new FormData(o).get(`due`)}`)})}export{a as mount};