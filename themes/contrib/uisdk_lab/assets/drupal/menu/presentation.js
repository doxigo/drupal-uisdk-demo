import{a}from"../chunks/chunk-M6JXTHZX.js";import{A as n,M as t,a as e,ga as r,n as i,oa as m}from"../chunks/chunk-V4LHUZ3D.js";function h(u){u.hasChildNodes()||(u.innerHTML=`
    <ui-menu presentation="sheet">
      <ui-menu-trigger>
        <button>Options</button>
      </ui-menu-trigger>
      <ui-menu-content>
        <ui-menu-item value="share">
          ${e(r,{"aria-hidden":"true"}).outerHTML}
          Share
        </ui-menu-item>
        <ui-menu-item value="copy-link">
          ${e(t,{"aria-hidden":"true"}).outerHTML}
          Copy link
        </ui-menu-item>
        <ui-menu-sub>
          <ui-menu-sub-trigger>
            ${e(n,{"aria-hidden":"true"}).outerHTML}
            Move to
            ${e(i,{"aria-hidden":"true"}).outerHTML}
          </ui-menu-sub-trigger>
          <ui-menu-sub-content>
            <ui-menu-item value="inbox">Inbox</ui-menu-item>
            <ui-menu-item value="archive">Archive</ui-menu-item>
          </ui-menu-sub-content>
        </ui-menu-sub>
        <ui-menu-separator></ui-menu-separator>
        <ui-menu-item value="delete" destructive>
          ${e(m,{"aria-hidden":"true"}).outerHTML}
          Delete
        </ui-menu-item>
      </ui-menu-content>
    </ui-menu>
  `),u.querySelector("ui-menu").addEventListener("action",o=>a(u,`Chose ${o.detail.value}`))}export{h as mount};
