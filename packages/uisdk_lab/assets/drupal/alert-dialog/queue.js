import{a as l}from"../chunks/chunk-M6JXTHZX.js";import{b as o}from"../chunks/chunk-EY4UNVZD.js";function g(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <button type="button">Review Two Projects</button>
      <ui-alert-dialog>
        <ui-alert-dialog-backdrop hidden></ui-alert-dialog-backdrop>
        <ui-alert-dialog-content hidden>
          <div data-slot="stack">
            <ui-alert-dialog-title></ui-alert-dialog-title>
            <ui-alert-dialog-description>
              Archived projects leave the active list. You can restore them later.
            </ui-alert-dialog-description>
          </div>
          <div data-slot="row">
            <ui-alert-dialog-close>
              <button>Cancel</button>
            </ui-alert-dialog-close>
            <ui-alert-dialog-close value="confirm">
              <button data-variant="solid">Archive</button>
            </ui-alert-dialog-close>
          </div>
        </ui-alert-dialog-content>
      </ui-alert-dialog>
    </div>
  `);let t=o(),a=e.querySelector("ui-alert-dialog"),n=e.querySelector("ui-alert-dialog-title");a.controller=t.controller,a.addEventListener("payloadchange",i=>{n.textContent=`Archive ${i.detail.value?.name}?`}),e.querySelector("button").addEventListener("click",async()=>{let i=t({name:"Acme"}),r=t({name:"Globex"}),[d,c]=await Promise.all([i,r]);l(e,`Acme: ${d?"confirmed":"canceled"}`),l(e,`Globex: ${c?"confirmed":"canceled"}`)})}export{g as mount};
