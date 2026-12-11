import{a as n,l as t,n as o}from"../chunks/chunk-V4LHUZ3D.js";var u=[{title:"Introduction",href:"#",description:"Unstyled components with one core for every framework."},{title:"Installation",href:"#",description:"Add the package for your framework and render your first part."},{title:"Styling",href:"#",description:"Style parts with data attributes, CSS variables and any CSS."}],r=[{value:"overlays",label:"Overlays",links:[{title:"Dialog",href:"#"},{title:"Popover",href:"#"},{title:"Tooltip",href:"#"}]},{value:"forms",label:"Forms",links:[{title:"Input",href:"#"},{title:"Select",href:"#"},{title:"Checkbox",href:"#"}]}];function m(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-navigation-menu aria-label="Main">
      <ui-navigation-menu-list>
        <ui-navigation-menu-item value="guides">
          <ui-navigation-menu-trigger>
            <button>
              Guides
              ${n(t,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content>
            <ul>
              ${u.map(i=>`
              <li>
                <ui-navigation-menu-link>
                  <a href="${i.href}">
                    <span>${i.title}</span>
                    <span data-slot="hint">${i.description}</span>
                  </a>
                </ui-navigation-menu-link>
              </li>`).join("")}
            </ul>
          </ui-navigation-menu-content>
        </ui-navigation-menu-item>
        <ui-navigation-menu-item value="components">
          <ui-navigation-menu-trigger>
            <button>
              Components
              ${n(t,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content>
            <ui-navigation-menu orientation="vertical">
              <ui-navigation-menu-list>
                ${r.map(i=>`
                <ui-navigation-menu-item value="${i.value}">
                  <ui-navigation-menu-trigger>
                    <button>
                      ${i.label}
                      ${n(o,{"aria-hidden":"true"}).outerHTML}
                    </button>
                  </ui-navigation-menu-trigger>
                  <ui-navigation-menu-content side-offset="9" align-offset="-5">
                    <ul>
                      ${i.links.map(a=>`
                      <li>
                        <ui-navigation-menu-link>
                          <a href="${a.href}">${a.title}</a>
                        </ui-navigation-menu-link>
                      </li>`).join("")}
                    </ul>
                  </ui-navigation-menu-content>
                </ui-navigation-menu-item>`).join("")}
              </ui-navigation-menu-list>
            </ui-navigation-menu>
          </ui-navigation-menu-content>
        </ui-navigation-menu-item>
      </ui-navigation-menu-list>
      <ui-navigation-menu-viewport side-offset="8"></ui-navigation-menu-viewport>
    </ui-navigation-menu>
  `)}export{m as mount};
