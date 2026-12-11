import"../chunks/menu-DH5cIJYy.js";import"../chunks/field-hx8J33oV.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/copy-B2HtL21e.js";import{t as n}from"../chunks/ellipsis-Djn32hEO.js";import{t as r}from"../chunks/pencil-omwDPJMA.js";import"../chunks/dialog-B3Beeval.js";import"../chunks/input-DcMxCt4y.js";function i(i){i.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button aria-label="File actions">${e(n,{"aria-hidden":`true`}).outerHTML}</button>
      </ui-menu-trigger>
      <ui-menu-content hidden>
        <ui-menu-item value="rename">
          ${e(r,{"aria-hidden":`true`}).outerHTML}
          Rename…
        </ui-menu-item>
        <ui-menu-item value="duplicate">
          ${e(t,{"aria-hidden":`true`}).outerHTML}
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
  `;let a=i.querySelector(`ui-dialog`);i.querySelector(`ui-menu`).addEventListener(`action`,e=>{e.detail.value===`rename`&&a.api.open()})}export{i as mount};