import"../chunks/field-hx8J33oV.js";import"../chunks/popover-DJ9z5V6-.js";import{log as e}from"../shared/log-DJU3a264.js";function t(t){t.innerHTML=`
    <ui-popover>
      <ui-popover-trigger>
        <button>Add Note</button>
      </ui-popover-trigger>
      <ui-popover-content>
        <ui-popover-title>Add a note</ui-popover-title>
        <ui-popover-description>Only your team can see it.</ui-popover-description>
        <ui-field>
          <ui-field-label>Note</ui-field-label>
          <textarea placeholder="Call the printer about the proofs."></textarea>
        </ui-field>
        <div data-slot="row" role="alert" hidden>
          Discard your note?
          <div data-slot="row">
            <button type="button" data-size="sm">Keep Editing</button>
            <button type="button" data-size="sm" data-variant="solid">Discard</button>
          </div>
        </div>
        <div data-slot="row">
          <ui-popover-close>
            <button>Cancel</button>
          </ui-popover-close>
          <button type="button" data-variant="solid">Save</button>
        </div>
      </ui-popover-content>
    </ui-popover>
  `;let n=t.querySelector(`ui-popover`),r=t.querySelector(`textarea`),i=t.querySelector(`[role="alert"]`),a=t.querySelector(`ui-popover-content > [data-slot="row"]:not([role])`),[o,s]=i.querySelectorAll(`button`),c=e=>{i.hidden=!e,a.hidden=e},l=()=>{c(!1),r.value=``,n.removeAttribute(`dismissible`)},u=()=>{l(),n.open=!1};r.addEventListener(`input`,()=>{r.value?n.setAttribute(`dismissible`,`false`):n.removeAttribute(`dismissible`)}),n.addEventListener(`dismissattempt`,n=>{e(t,`Kept open (${n.detail.reason})`),c(!0)}),o.addEventListener(`click`,()=>{c(!1),r.focus()}),s.addEventListener(`click`,()=>{e(t,`Discarded the note`),u()}),a.querySelector(`[data-variant=solid]`).addEventListener(`click`,()=>{e(t,r.value?`Saved the note`:`Nothing to save`),u()}),n.addEventListener(`openchange`,e=>{e.detail.value||l()})}export{t as mount};