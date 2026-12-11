import"../chunks/field-hx8J33oV.js";import{n as e,t}from"../chunks/password-input-BfOUeOm_.js";import{t as n}from"../chunks/createElement-2t5uZz0W.js";var r=[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`}]];function i(i){i.innerHTML=`
    <ui-field>
      <ui-field-label>Password</ui-field-label>
      <ui-password-input name="password">
        <input />
        ${n(r,{"aria-hidden":`true`}).outerHTML}
        <ui-password-input-toggle>
          <button aria-label="Show password">
            ${n(t,{"aria-hidden":`true`}).outerHTML}
            ${n(e,{"aria-hidden":`true`}).outerHTML}
          </button>
        </ui-password-input-toggle>
      </ui-password-input>
      <p data-slot="caps-lock">Caps Lock is on.</p>
    </ui-field>
  `}export{i as mount};