import"../chunks/field-hx8J33oV.js";import"../chunks/input-DcMxCt4y.js";import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/button-BCnIAjrq.js";function t(t){let n=`publish-hint-${crypto.randomUUID()}`;t.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Title</ui-field-label>
        <ui-input>
          <input />
        </ui-input>
      </ui-field>
      <div data-slot="row">
        <ui-button disabled focusable-when-disabled>
          <button aria-describedby="${n}">Publish</button>
        </ui-button>
        <p id="${n}" data-slot="hint">Add a title to publish.</p>
      </div>
    </div>
  `;let r=t.querySelector(`input`),i=t.querySelector(`ui-button`),a=t.querySelector(`p`);r.addEventListener(`input`,()=>{let e=r.value.trim()!==``;i.disabled=!e,a.textContent=e?`Ready to publish.`:`Add a title to publish.`}),i.addEventListener(`action`,()=>e(t,`Published “${r.value}”`))}export{t as mount};