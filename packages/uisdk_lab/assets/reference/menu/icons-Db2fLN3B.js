import"../chunks/menu-DH5cIJYy.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/code-CD-1bBhO.js";import{t as n}from"../chunks/download-DGaAaIh0.js";import{t as r}from"../chunks/link-CCdisKkx.js";import{t as i}from"../chunks/mail-D9Cjr4PF.js";import{t as a}from"../chunks/reply-E4SCrRXY.js";import{t as o}from"../chunks/share-CaET65y1.js";import{log as s}from"../shared/log-DJU3a264.js";function c(c){c.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>
          ${e(o,{"aria-hidden":`true`}).outerHTML}
          Share
        </button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-item value="copy-link">
          <ui-menu-item-icon>
            ${e(r,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-item-icon>
          Copy link
        </ui-menu-item>
        <ui-menu-item value="email">
          <ui-menu-item-icon>
            ${e(i,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-item-icon>
          Email
        </ui-menu-item>
        <ui-menu-item value="reply">
          <ui-menu-item-icon mirror>
            ${e(a,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-item-icon>
          Reply
        </ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="download">
          <ui-menu-item-icon>
            ${e(n,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-item-icon>
          Download
        </ui-menu-item>
        <ui-menu-item value="embed">
          <ui-menu-item-icon>
            ${e(t,{"aria-hidden":`true`}).outerHTML}
          </ui-menu-item-icon>
          Embed
        </ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `,c.querySelector(`ui-menu`).addEventListener(`action`,e=>s(c,`Chose ${e.detail.value}`))}export{c as mount};