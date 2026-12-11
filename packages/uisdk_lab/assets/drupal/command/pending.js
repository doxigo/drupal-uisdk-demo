import{a as i}from"../chunks/chunk-M6JXTHZX.js";import{P as c,a as r}from"../chunks/chunk-V4LHUZ3D.js";var m=e=>new Promise(n=>setTimeout(n,e));function p(e){let n=r(c,{"data-slot":"spinner","aria-hidden":"true"}).outerHTML;e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <ui-command>
        <ui-command-input>
          <input aria-label="Search actions" placeholder="Search actions\u2026" />
        </ui-command-input>
        <ui-command-list>
          <ui-command-item value="deploy" label="Deploy to production">
            Deploy to production
            ${n}
          </ui-command-item>
          <ui-command-item value="sync" label="Sync with server">
            Sync with server
            ${n}
            <span data-slot="hint" data-error hidden>Failed, try again</span>
          </ui-command-item>
        </ui-command-list>
      </ui-command>
    </div>
  `);let t=e.querySelector("[data-error]");e.querySelector("ui-command").addEventListener("action",l=>{let{value:a,waitUntil:o}=l.detail;if(a==="deploy"&&o(m(1200).then(()=>i(e,"Deployed to production"))),a==="sync"){t.hidden=!0;let d=m(600).then(()=>{throw i(e,"Couldn't sync: offline"),new Error("Offline")});o(d),d.catch(()=>t.hidden=!1)}})}export{p as mount};
