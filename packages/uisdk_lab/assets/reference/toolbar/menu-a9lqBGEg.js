import"../chunks/menu-DH5cIJYy.js";import"../chunks/toolbar-Bc3Fb2H9.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";import{log as n}from"../shared/log-DJU3a264.js";function r(r){r.innerHTML=`
    <ui-toolbar aria-label="Document">
      <ui-toolbar-button>
        <button data-action="save">Save</button>
      </ui-toolbar-button>
      <ui-menu>
        <ui-toolbar-button>
          <ui-menu-trigger>
            <button>
              Share
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-menu-trigger>
        </ui-toolbar-button>
        <ui-menu-content>
          <ui-menu-item value="email">Email</ui-menu-item>
          <ui-menu-item value="link">Copy Link</ui-menu-item>
        </ui-menu-content>
      </ui-menu>
      <ui-toolbar-button>
        <button data-action="print">Print</button>
      </ui-toolbar-button>
    </ui-toolbar>
  `,r.querySelector(`[data-action=save]`).addEventListener(`click`,()=>n(r,`Saved`)),r.querySelector(`ui-menu`).addEventListener(`action`,e=>n(r,`Shared by ${e.detail.value}`)),r.querySelector(`[data-action=print]`).addEventListener(`click`,()=>n(r,`Printed`))}export{r as mount};