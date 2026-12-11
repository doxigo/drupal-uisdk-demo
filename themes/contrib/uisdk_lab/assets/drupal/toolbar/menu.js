import{a as e}from"../chunks/chunk-M6JXTHZX.js";import{a as n,l as i}from"../chunks/chunk-V4LHUZ3D.js";function r(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-toolbar aria-label="Document">
      <ui-toolbar-button>
        <button data-action="save">Save</button>
      </ui-toolbar-button>
      <ui-menu>
        <ui-toolbar-button>
          <ui-menu-trigger>
            <button>
              Share
              ${n(i,{"aria-hidden":"true"}).outerHTML}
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
  `),t.querySelector("[data-action=save]").addEventListener("click",()=>e(t,"Saved")),t.querySelector("ui-menu").addEventListener("action",u=>e(t,`Shared by ${u.detail.value}`)),t.querySelector("[data-action=print]").addEventListener("click",()=>e(t,"Printed"))}export{r as mount};
