import{a as g}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as s,p as d,xa as b,ya as m}from"../chunks/chunk-V4LHUZ3D.js";var n=["50%","75%","100%","150%","200%"];function L(o){o.hasChildNodes()||(o.innerHTML=`
    <ui-toolbar aria-label="View">
      <ui-toolbar-button data-action="zoom-out">
        <button aria-label="Zoom out">
          ${i(b,{"aria-hidden":"true"}).outerHTML}
        </button>
      </ui-toolbar-button>
      <ui-select default-value="100%">
        <ui-toolbar-button>
          <ui-select-trigger>
            <button aria-label="Zoom">
              <ui-select-value></ui-select-value>
              ${i(d,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-select-trigger>
        </ui-toolbar-button>
        <ui-select-content>
          ${n.map(t=>`
                <ui-select-item value="${t}">
                  ${t}
                  <ui-select-item-indicator>${i(s,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
                </ui-select-item>
              `).join("")}
        </ui-select-content>
      </ui-select>
      <ui-toolbar-button data-action="zoom-in">
        <button aria-label="Zoom in">
          ${i(m,{"aria-hidden":"true"}).outerHTML}
        </button>
      </ui-toolbar-button>
    </ui-toolbar>
  `);let a=o.querySelector("ui-select"),u=o.querySelector("[data-action=zoom-out]"),l=o.querySelector("[data-action=zoom-in]"),r=t=>{let e=n.indexOf(t);u.toggleAttribute("disabled",e===0),l.toggleAttribute("disabled",e===n.length-1),g(o,`Zoom ${t}`)},c=t=>{let e=n[n.indexOf(a.value)+t];a.value=e,r(e)};u.addEventListener("click",()=>c(-1)),l.addEventListener("click",()=>c(1)),a.addEventListener("valuechange",t=>{let e=t.detail.value;e&&r(e)})}export{L as mount};
