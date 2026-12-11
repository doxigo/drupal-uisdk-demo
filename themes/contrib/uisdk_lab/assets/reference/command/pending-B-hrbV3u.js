import"../chunks/command-7W_rGIe2.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/loader-circle-BrJxa75y.js";import{log as n}from"../shared/log-DJU3a264.js";var r=e=>new Promise(t=>setTimeout(t,e));function i(i){let a=e(t,{"data-slot":`spinner`,"aria-hidden":`true`}).outerHTML;i.innerHTML=`
    <div data-slot="stack">
      <ui-command>
        <ui-command-input>
          <input aria-label="Search actions" placeholder="Search actions…" />
        </ui-command-input>
        <ui-command-list>
          <ui-command-item value="deploy" label="Deploy to production">
            Deploy to production
            ${a}
          </ui-command-item>
          <ui-command-item value="sync" label="Sync with server">
            Sync with server
            ${a}
            <span data-slot="hint" data-error hidden>Failed, try again</span>
          </ui-command-item>
        </ui-command-list>
      </ui-command>
    </div>
  `;let o=i.querySelector(`[data-error]`);i.querySelector(`ui-command`).addEventListener(`action`,e=>{let{value:t,waitUntil:a}=e.detail;if(t===`deploy`&&a(r(1200).then(()=>n(i,`Deployed to production`))),t===`sync`){o.hidden=!0;let e=r(600).then(()=>{throw n(i,`Couldn't sync: offline`),Error(`Offline`)});a(e),e.catch(()=>o.hidden=!1)}})}export{i as mount};