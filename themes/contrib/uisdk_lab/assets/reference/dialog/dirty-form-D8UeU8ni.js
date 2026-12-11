import"../chunks/field-hx8J33oV.js";import"../chunks/dialog-B3Beeval.js";function e(e){e.innerHTML=`
    <ui-dialog>
      <ui-dialog-trigger>
        <button>Write a Post</button>
      </ui-dialog-trigger>
      <ui-dialog-backdrop hidden></ui-dialog-backdrop>
      <ui-dialog-content hidden>
        <div data-slot="stack">
          <ui-dialog-title>New post</ui-dialog-title>
          <ui-dialog-description>Share an update with your team.</ui-dialog-description>
        </div>
        <ui-field>
          <ui-field-label>Post</ui-field-label>
          <textarea placeholder="What's new?"></textarea>
        </ui-field>
        <div data-slot="row" role="alert" hidden>
          Discard your changes?
          <div data-slot="row">
            <button type="button">Keep Editing</button>
            <button data-variant="solid" type="button">Discard</button>
          </div>
        </div>
        <div data-slot="row">
          <ui-dialog-close value="post">
            <button data-variant="solid">Post</button>
          </ui-dialog-close>
        </div>
      </ui-dialog-content>
    </ui-dialog>
  `;let t=e.querySelector(`ui-dialog`),n=e.querySelector(`textarea`),r=e.querySelector(`[role="alert"]`),i=e.querySelector(`ui-dialog-content > [data-slot="row"]:not([role])`),[a,o]=r.querySelectorAll(`button`),s=e=>{r.hidden=!e,i.hidden=e};n.addEventListener(`input`,()=>{n.value?t.setAttribute(`dismissible`,`false`):t.removeAttribute(`dismissible`)}),t.addEventListener(`dismissattempt`,()=>s(!0)),a.addEventListener(`click`,()=>{s(!1),n.focus()}),o.addEventListener(`click`,()=>t.open=!1),t.addEventListener(`openchange`,e=>{e.detail.value||(s(!1),n.value=``,t.removeAttribute(`dismissible`))})}export{e as mount};