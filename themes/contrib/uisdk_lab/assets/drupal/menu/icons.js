import{a}from"../chunks/chunk-M6JXTHZX.js";import{A as n,M as m,R as t,a as e,aa as r,ga as o,w as u}from"../chunks/chunk-V4LHUZ3D.js";function h(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-menu>
      <ui-menu-trigger>
        <button>
          ${e(o,{"aria-hidden":"true"}).outerHTML}
          Share
        </button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-item value="copy-link">
          <ui-menu-item-icon>
            ${e(m,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-item-icon>
          Copy link
        </ui-menu-item>
        <ui-menu-item value="email">
          <ui-menu-item-icon>
            ${e(t,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-item-icon>
          Email
        </ui-menu-item>
        <ui-menu-item value="reply">
          <ui-menu-item-icon mirror>
            ${e(r,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-item-icon>
          Reply
        </ui-menu-item>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="download">
          <ui-menu-item-icon>
            ${e(n,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-item-icon>
          Download
        </ui-menu-item>
        <ui-menu-item value="embed">
          <ui-menu-item-icon>
            ${e(u,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-item-icon>
          Embed
        </ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `),i.querySelector("ui-menu").addEventListener("action",d=>a(i,`Chose ${d.detail.value}`))}export{h as mount};
