import"../chunks/field-hx8J33oV.js";import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";import"../chunks/textarea-BrDihSkd.js";function n(n){n.innerHTML=`
    <ui-accordion default-value="reply">
      <ui-accordion-item value="reply">
        <ui-accordion-header>
          <h3>
            <ui-accordion-trigger>
              <button type="button" aria-expanded="true">
                Reply to this thread
                ${e(t,{"aria-hidden":`true`}).outerHTML}
              </button>
            </ui-accordion-trigger>
          </h3>
        </ui-accordion-header>
        <ui-accordion-panel keep-mounted>
          <ui-field>
            <ui-field-label>Message</ui-field-label>
            <ui-textarea>
              <textarea rows="3" placeholder="Write a reply…"></textarea>
            </ui-textarea>
          </ui-field>
        </ui-accordion-panel>
      </ui-accordion-item>
      <ui-accordion-item value="formatting">
        <ui-accordion-header>
          <h3>
            <ui-accordion-trigger>
              <button type="button" aria-expanded="false">
                Formatting
                ${e(t,{"aria-hidden":`true`}).outerHTML}
              </button>
            </ui-accordion-trigger>
          </h3>
        </ui-accordion-header>
        <ui-accordion-panel hidden>
          <p>Use **bold**, _italics_ and \`code\`. Links paste as previews.</p>
        </ui-accordion-panel>
      </ui-accordion-item>
    </ui-accordion>
  `}export{n as mount};