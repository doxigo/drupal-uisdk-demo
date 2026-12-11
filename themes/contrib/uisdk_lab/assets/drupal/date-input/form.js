import{a as t}from"../chunks/chunk-M6JXTHZX.js";function n(e){e.hasChildNodes()||(e.innerHTML=`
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
  `);let i=e.querySelector("form");i.addEventListener("submit",u=>{u.preventDefault();let l=[...new FormData(i)].map(([a,d])=>`${a}=${d}`);t(e,`Submitted ${l.join(", ")}`)})}export{n as mount};
