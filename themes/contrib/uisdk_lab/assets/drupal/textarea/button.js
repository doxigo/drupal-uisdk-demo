import{a}from"../chunks/chunk-M6JXTHZX.js";function s(e){e.hasChildNodes()||(e.innerHTML=`
    <form data-slot="stack">
      <ui-field name="message">
        <ui-field-label>Message</ui-field-label>
        <ui-textarea>
          <textarea required placeholder="Write a reply to Hollis Grant\u2026"></textarea>
        </ui-textarea>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Send Message</button>
      </div>
    </form>
  `);let t=e.querySelector("form"),i=e.querySelector("ui-textarea");t.addEventListener("submit",r=>{r.preventDefault(),a(e,`Sent \u201C${new FormData(t).get("message")}\u201D`),i.api.clear()})}export{s as mount};
