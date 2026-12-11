import"../chunks/field-hx8J33oV.js";import"../chunks/trigger-menu-BzI6c2XR.js";import{log as e}from"../shared/log-DJU3a264.js";var t=[{value:`hollis`,label:`Hollis Grant`},{value:`ines`,label:`Inès Moreau`},{value:`kofi`,label:`Kofi Mensah`},{value:`wren`,label:`Wren Takahashi`},{value:`tomasz`,label:`Tomasz Wójcik`}],n=[{value:`status`,label:`status`,arguments:[{name:`status`,hint:`<status>`,required:!0,items:[`available`,`busy`,`away`]}]}];function r(r){r.innerHTML=`
    <ui-trigger-menu shortcut="ctrl+j">
      <ui-field>
        <ui-field-label>Message</ui-field-label>
        <ui-trigger-menu-input>
          <textarea placeholder="Type @ or /…"></textarea>
        </ui-trigger-menu-input>
      </ui-field>
    </ui-trigger-menu>
  `;let i=r.querySelector(`ui-trigger-menu`);i.triggers=[{char:`@`,items:t},{char:`/`,boundary:`start`,items:n}],i.addEventListener(`openchange`,t=>{let{value:n,reason:i}=t.detail;e(r,`${n?`Opening`:`Closing`} (${i})`)}),i.addEventListener(`openchangecomplete`,t=>e(r,t.detail.value?`Open`:`Closed`)),i.addEventListener(`querychange`,t=>{let{value:n,argument:i}=t.detail;e(r,`Query “${n}”${i?` for ${i}`:``}`)})}export{r as mount};