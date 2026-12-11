import{a as t}from"../chunks/chunk-M6JXTHZX.js";var r=[{value:"status",label:"status",arguments:[{name:"status",hint:"<status>",required:!0,items:["available","busy","away"]},{name:"until",hint:"[until]",items:["30m","1h","4h","today"],allowCustomValue:!1}]},{value:"search",label:"search",arguments:[{name:"query",hint:"<query>",required:!0}]},{value:"away",label:"away",after:"submit"},{value:"clear",label:"clear"}];function s(e){e.hasChildNodes()||(e.innerHTML=`
    <form data-slot="stack">
      <ui-trigger-menu>
        <ui-field name="message">
          <ui-field-label>Message</ui-field-label>
          <ui-trigger-menu-input>
            <textarea placeholder="Type / for commands\u2026"></textarea>
          </ui-trigger-menu-input>
        </ui-field>
        <ui-trigger-menu-hint></ui-trigger-menu-hint>
      </ui-trigger-menu>
    </form>
  `);let u=e.querySelector("form"),i=e.querySelector("ui-trigger-menu");i.triggers=[{char:"/",boundary:"start",type:"command",items:r}],i.addEventListener("itemselect",a=>{t(e,["Chose",`/${a.detail.value}`,...Object.values(a.detail.arguments)].join(" "))}),u.addEventListener("submit",a=>{a.preventDefault(),t(e,`Sent ${new FormData(u).get("message")}`)})}export{s as mount};
