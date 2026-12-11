import{a as i}from"../chunks/chunk-M6JXTHZX.js";var u=t=>new Promise(n=>setTimeout(n,t));function r(t){t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <ui-button><button>Save Changes</button></ui-button>
    </div>
  `);let n=t.querySelector("ui-button"),e=n.querySelector("button");n.addEventListener("action",a=>{e.textContent="Saving\u2026";let o=u(1e3).then(()=>{throw i(t,"Couldn't save. Check your connection and try again."),new Error("Couldn't save")});a.detail.waitUntil(o),o.catch(()=>{e.textContent="Try Again"})})}export{r as mount};
