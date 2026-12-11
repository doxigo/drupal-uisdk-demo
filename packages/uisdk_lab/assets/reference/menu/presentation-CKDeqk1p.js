import"../chunks/menu-DH5cIJYy.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";import{t as n}from"../chunks/download-DGaAaIh0.js";import{t as r}from"../chunks/link-CCdisKkx.js";import{t as i}from"../chunks/share-CaET65y1.js";import{t as a}from"../chunks/trash-CGsQOX3d.js";import{log as o}from"../shared/log-DJU3a264.js";function s(s){s.innerHTML=`
    <ui-menu presentation="sheet">
      <ui-menu-trigger>
        <button>Options</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-item value="share">
          ${e(i,{"aria-hidden":`true`}).outerHTML}
          Share
        </ui-menu-item>
        <ui-menu-item value="copy-link">
          ${e(r,{"aria-hidden":`true`}).outerHTML}
          Copy link
        </ui-menu-item>
        <ui-menu-sub>
          <ui-menu-sub-trigger>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
            Move to
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-sub-trigger>
          <ui-menu-sub-content>
            <ui-menu-item value="inbox">Inbox</ui-menu-item>
            <ui-menu-item value="archive">Archive</ui-menu-item>
          </ui-menu-sub-content>
        </ui-menu-sub>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="delete" destructive>
          ${e(a,{"aria-hidden":`true`}).outerHTML}
          Delete
        </ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `,s.querySelector(`ui-menu`).addEventListener(`action`,e=>o(s,`Chose ${e.detail.value}`))}export{s as mount};