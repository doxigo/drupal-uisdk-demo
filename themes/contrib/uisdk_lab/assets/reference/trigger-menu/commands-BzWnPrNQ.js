import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{value:`status`,label:`status`,arguments:[{name:`status`,hint:`<status>`,required:!0,items:[`available`,`busy`,`away`]},{name:`until`,hint:`[until]`,items:[`30m`,`1h`,`4h`,`today`],allowCustomValue:!1}]},{value:`search`,label:`search`,arguments:[{name:`query`,hint:`<query>`,required:!0}]},{value:`away`,label:`away`,after:`submit`},{value:`clear`,label:`clear`}];function n(n){n.innerHTML=`
    <form data-slot="stack">
      <ui-trigger-menu>
        <ui-field name="message">
          <ui-field-label>Message</ui-field-label>
          <ui-trigger-menu-input>
            <textarea placeholder="Type / for commands…"></textarea>
          </ui-trigger-menu-input>
        </ui-field>
        <ui-trigger-menu-hint></ui-trigger-menu-hint>
      </ui-trigger-menu>
    </form>
  `;let r=n.querySelector(`form`),i=n.querySelector(`ui-trigger-menu`);i.triggers=[{char:`/`,boundary:`start`,type:`command`,items:t}],i.addEventListener(`itemselect`,t=>{e(n,[`Chose`,`/${t.detail.value}`,...Object.values(t.detail.arguments)].join(` `))}),r.addEventListener(`submit`,t=>{t.preventDefault(),e(n,`Sent ${new FormData(r).get(`message`)}`)})}export{n as mount};