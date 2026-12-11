import"../chunks/field-hx8J33oV.js";import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/date-input-DB8396yX.js";function t(t){t.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Clear</button>
      </div>
      <ui-field>
        <ui-field-label>Due date</ui-field-label>
        <ui-date-input default-value="2026-11-02"></ui-date-input>
      </ui-field>
    </div>
  `;let n=t.querySelector(`ui-date-input`);n.addEventListener(`valuechange`,n=>{e(t,`Due date ${n.detail.value??`empty`}`)}),t.querySelector(`button`).addEventListener(`click`,()=>{n.value=null})}export{t as mount};