import"../chunks/toggle-B8e01pTE.js";import"../chunks/toolbar-Bc3Fb2H9.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{n as t,r as n,t as r}from"../chunks/text-align-start-DE2BrLKb.js";import{log as i}from"../shared/log-DJU3a264.js";var a=[[`path`,{d:`M11 5h10`}],[`path`,{d:`M11 12h10`}],[`path`,{d:`M11 19h10`}],[`path`,{d:`M4 4h1v5`}],[`path`,{d:`M4 9h2`}],[`path`,{d:`M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02`}]],o=[[`path`,{d:`M3 5h.01`}],[`path`,{d:`M3 12h.01`}],[`path`,{d:`M3 19h.01`}],[`path`,{d:`M8 5h13`}],[`path`,{d:`M8 12h13`}],[`path`,{d:`M8 19h13`}]],s=[{value:`left`,label:`Align left`,icon:r},{value:`center`,label:`Align center`,icon:n},{value:`right`,label:`Align right`,icon:t}],c=[{value:`bulleted`,label:`Bulleted list`,icon:o},{value:`numbered`,label:`Numbered list`,icon:a}],l=t=>t.map(t=>`
        <ui-toggle value="${t.value}">
          <button aria-label="${t.label}">
            <ui-toggle-icon>${e(t.icon,{"aria-hidden":`true`}).outerHTML}</ui-toggle-icon>
          </button>
        </ui-toggle>
      `).join(``);function u(e){e.innerHTML=`
    <ui-toolbar aria-label="Paragraph">
      <ui-toggle-group default-value="left" deselectable="false" aria-label="Alignment">
        ${l(s)}
      </ui-toggle-group>
      <ui-toolbar-separator></ui-toolbar-separator>
      <ui-toggle-group aria-label="List">
        ${l(c)}
      </ui-toggle-group>
    </ui-toolbar>
  `;let[t,n]=e.querySelectorAll(`ui-toggle-group`);t.addEventListener(`valuechange`,t=>i(e,`Align ${t.detail.value[0]}`)),n.addEventListener(`valuechange`,t=>{let[n]=t.detail.value;i(e,c.find(e=>e.value===n)?.label??`No list`)})}export{u as mount};