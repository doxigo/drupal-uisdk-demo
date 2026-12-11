function u(e){e.hasChildNodes()||(e.innerHTML=`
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
  `);let t=e.querySelector("ui-dialog"),i=e.querySelector("textarea"),o=e.querySelector('[role="alert"]'),l=e.querySelector('ui-dialog-content > [data-slot="row"]:not([role])'),[n,s]=o.querySelectorAll("button"),d=a=>{o.hidden=!a,l.hidden=a};i.addEventListener("input",()=>{i.value?t.setAttribute("dismissible","false"):t.removeAttribute("dismissible")}),t.addEventListener("dismissattempt",()=>d(!0)),n.addEventListener("click",()=>{d(!1),i.focus()}),s.addEventListener("click",()=>t.open=!1),t.addEventListener("openchange",a=>{a.detail.value||(d(!1),i.value="",t.removeAttribute("dismissible"))})}export{u as mount};
