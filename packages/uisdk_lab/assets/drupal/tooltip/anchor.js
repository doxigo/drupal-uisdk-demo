import{K as e,a as o}from"../chunks/chunk-V4LHUZ3D.js";function l(t){let i=`webhook-url-${crypto.randomUUID()}`;t.hasChildNodes()||(t.innerHTML=`
    <ui-field>
      <ui-field-label>Webhook URL</ui-field-label>
      <div data-slot="row" id="${i}">
        <ui-input>
          <input placeholder="https://" />
        </ui-input>
        <ui-tooltip>
          <ui-tooltip-trigger>
            <button aria-label="About webhooks">${o(e,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-tooltip-trigger>
          <ui-tooltip-content anchor="#${i}" side="bottom" align="start">
            We send a POST request here for every new order.
          </ui-tooltip-content>
        </ui-tooltip>
      </div>
    </ui-field>
  `)}export{l as mount};
