import"../chunks/field-hx8J33oV.js";import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/textarea-BrDihSkd.js";function t(t){t.innerHTML=`
    <form data-slot="stack">
      <ui-field name="message">
        <ui-field-label>Message</ui-field-label>
        <ui-textarea>
          <textarea required placeholder="Write a reply to Hollis Grant…"></textarea>
        </ui-textarea>
      </ui-field>
      <div data-slot="row">
        <button type="submit" data-variant="solid">Send Message</button>
      </div>
    </form>
  `;let n=t.querySelector(`form`),r=t.querySelector(`ui-textarea`);n.addEventListener(`submit`,i=>{i.preventDefault(),e(t,`Sent “${new FormData(n).get(`message`)}”`),r.api.clear()})}export{t as mount};