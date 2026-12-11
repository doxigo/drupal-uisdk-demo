import"../chunks/tooltip-DRWUaR2t.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/info-Bq1CfeLE.js";import"../chunks/input-DcMxCt4y.js";function n(n){let r=`webhook-url-${crypto.randomUUID()}`;n.innerHTML=`
    <ui-field>
      <ui-field-label>Webhook URL</ui-field-label>
      <div data-slot="row" id="${r}">
        <ui-input>
          <input placeholder="https://" />
        </ui-input>
        <ui-tooltip>
          <ui-tooltip-trigger>
            <button aria-label="About webhooks">${e(t,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-tooltip-trigger>
          <ui-tooltip-content anchor="#${r}" side="bottom" align="start">
            We send a POST request here for every new order.
          </ui-tooltip-content>
        </ui-tooltip>
      </div>
    </ui-field>
  `}export{n as mount};