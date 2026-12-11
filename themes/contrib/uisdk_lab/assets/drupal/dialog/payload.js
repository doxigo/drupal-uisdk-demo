import{a}from"../chunks/chunk-M6JXTHZX.js";var d=[{id:"INV-001",customer:"Acme",amount:"$250.00",status:"Paid"},{id:"INV-002",customer:"Globex",amount:"$150.00",status:"Due"},{id:"INV-003",customer:"Initech",amount:"$350.00",status:"Due"}];function u(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Open from Code</button>
      </div>
      <ul data-slot="list"></ul>
      <ui-dialog id="invoice-reminder">
        <ui-dialog-backdrop hidden></ui-dialog-backdrop>
        <ui-dialog-content hidden>
          <div data-slot="stack">
            <ui-dialog-title></ui-dialog-title>
            <ui-dialog-description></ui-dialog-description>
          </div>
          <div data-slot="row">
            <ui-dialog-close>
              <button>Cancel</button>
            </ui-dialog-close>
            <ui-dialog-close value="send">
              <button data-variant="solid">Send reminder</button>
            </ui-dialog-close>
          </div>
        </ui-dialog-content>
      </ui-dialog>
    </div>
  `);let l=i.querySelector("ul"),n=i.querySelector("ui-dialog");for(let t of d){let e=document.createElement("li");e.dataset.slot="row",e.innerHTML=`${t.customer}<span data-slot="hint">${t.amount} \xB7 ${t.status}</span>`;let o=Object.assign(document.createElement("ui-dialog-trigger"),{payload:t});o.setAttribute("for","invoice-reminder"),t.status==="Paid"&&o.setAttribute("disabled",""),o.innerHTML=`<button aria-label="Remind ${t.customer}">Remind</button>`,e.append(o),l.append(e)}n.addEventListener("payloadchange",t=>{let e=t.detail.value;i.querySelector("ui-dialog-title").textContent=`Remind ${e?.customer}`,i.querySelector("ui-dialog-description").textContent=`${e?.id} for ${e?.amount} is due. We'll email the billing contact.`}),n.addEventListener("openchange",t=>{!t.detail.value&&t.detail.returnValue==="send"&&a(i,"Reminder sent")}),i.querySelector("[data-slot=controls] button").addEventListener("click",async()=>{let{reason:t,returnValue:e}=await n.api.open({payload:d[2]});a(i,e==="send"?"Reminder sent from code":`Closed (${t})`)})}export{u as mount};
