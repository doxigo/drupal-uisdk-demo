import{a as n}from"../chunks/chunk-M6JXTHZX.js";function v(e){e.hasChildNodes()||(e.innerHTML=`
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
  `);let t=e.querySelector("ui-popover"),i=e.querySelector("textarea"),r=e.querySelector('[role="alert"]'),d=e.querySelector('ui-popover-content > [data-slot="row"]:not([role])'),[u,p]=r.querySelectorAll("button"),a=o=>{r.hidden=!o,d.hidden=o},l=()=>{a(!1),i.value="",t.removeAttribute("dismissible")},s=()=>{l(),t.open=!1};i.addEventListener("input",()=>{i.value?t.setAttribute("dismissible","false"):t.removeAttribute("dismissible")}),t.addEventListener("dismissattempt",o=>{n(e,`Kept open (${o.detail.reason})`),a(!0)}),u.addEventListener("click",()=>{a(!1),i.focus()}),p.addEventListener("click",()=>{n(e,"Discarded the note"),s()}),d.querySelector("[data-variant=solid]").addEventListener("click",()=>{n(e,i.value?"Saved the note":"Nothing to save"),s()}),t.addEventListener("openchange",o=>{o.detail.value||l()})}export{v as mount};
