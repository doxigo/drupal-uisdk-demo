import{B as t,Y as a,a as e,x as u}from"../chunks/chunk-V4LHUZ3D.js";function o(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button aria-label="File actions">${e(t,{"aria-hidden":"true"}).outerHTML}</button>
      </ui-menu-trigger>
      <ui-menu-content hidden>
        <ui-menu-item value="rename">
          ${e(a,{"aria-hidden":"true"}).outerHTML}
          Rename\u2026
        </ui-menu-item>
        <ui-menu-item value="duplicate">
          ${e(u,{"aria-hidden":"true"}).outerHTML}
          Duplicate
        </ui-menu-item>
      </ui-menu-content>
    </ui-menu>
    <ui-dialog>
      <ui-dialog-backdrop hidden></ui-dialog-backdrop>
      <ui-dialog-content hidden>
        <div data-slot="stack">
          <ui-dialog-title>Rename file</ui-dialog-title>
          <ui-dialog-description>Names must be unique in a folder.</ui-dialog-description>
        </div>
        <ui-field>
          <ui-field-label>Name</ui-field-label>
          <ui-input>
            <input value="report.pdf" />
          </ui-input>
        </ui-field>
        <div data-slot="row">
          <ui-dialog-close>
            <button>Cancel</button>
          </ui-dialog-close>
          <ui-dialog-close value="rename">
            <button data-variant="solid">Rename</button>
          </ui-dialog-close>
        </div>
      </ui-dialog-content>
    </ui-dialog>
  `);let n=i.querySelector("ui-dialog");i.querySelector("ui-menu").addEventListener("action",l=>{l.detail.value==="rename"&&n.api.open()})}export{o as mount};
