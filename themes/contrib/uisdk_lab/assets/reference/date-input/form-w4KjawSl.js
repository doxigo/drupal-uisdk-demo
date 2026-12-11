import"../chunks/field-hx8J33oV.js";import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/date-input-DB8396yX.js";import"../chunks/time-input-DsjEinvJ.js";function t(t){t.innerHTML=`
    <form data-slot="stack">
      <ui-field>
        <ui-field-label>Date</ui-field-label>
        <ui-date-input name="date" default-value="2026-11-02" required></ui-date-input>
        <ui-field-error></ui-field-error>
      </ui-field>
      <ui-field>
        <ui-field-label>Time</ui-field-label>
        <ui-time-input name="time" default-value="09:30" required></ui-time-input>
        <ui-field-error></ui-field-error>
      </ui-field>
      <div data-slot="row">
        <button type="reset">Reset</button>
        <button type="submit" data-variant="solid">Book</button>
      </div>
    </form>
  `;let n=t.querySelector(`form`);n.addEventListener(`submit`,r=>{r.preventDefault();let i=[...new FormData(n)].map(([e,t])=>`${e}=${t}`);e(t,`Submitted ${i.join(`, `)}`)})}export{t as mount};