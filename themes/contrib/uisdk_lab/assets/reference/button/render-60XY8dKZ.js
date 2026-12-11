import{log as e}from"../shared/log-DJU3a264.js";import"../chunks/button-BCnIAjrq.js";var t=e=>new Promise(t=>setTimeout(t,e));function n(n){n.innerHTML=`
    <div data-slot="stack">
      <ui-button><button>Save Changes</button></ui-button>
    </div>
  `;let r=n.querySelector(`ui-button`),i=r.querySelector(`button`);r.addEventListener(`action`,r=>{i.textContent=`Saving…`;let a=t(1e3).then(()=>{throw e(n,`Couldn't save. Check your connection and try again.`),Error(`Couldn't save`)});r.detail.waitUntil(a),a.catch(()=>{i.textContent=`Try Again`})})}export{n as mount};