import"../chunks/navigation-menu-uxm6T7-L.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";import{t as n}from"../chunks/chevron-right-C9isejyZ.js";var r=[{title:`Introduction`,href:`#`,description:`Unstyled components with one core for every framework.`},{title:`Installation`,href:`#`,description:`Add the package for your framework and render your first part.`},{title:`Styling`,href:`#`,description:`Style parts with data attributes, CSS variables and any CSS.`}],i=[{value:`overlays`,label:`Overlays`,links:[{title:`Dialog`,href:`#`},{title:`Popover`,href:`#`},{title:`Tooltip`,href:`#`}]},{value:`forms`,label:`Forms`,links:[{title:`Input`,href:`#`},{title:`Select`,href:`#`},{title:`Checkbox`,href:`#`}]}];function a(a){a.innerHTML=`
    <ui-navigation-menu aria-label="Main">
      <ui-navigation-menu-list>
        <ui-navigation-menu-item value="guides">
          <ui-navigation-menu-trigger>
            <button>
              Guides
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content>
            <ul>
              ${r.map(e=>`
              <li>
                <ui-navigation-menu-link>
                  <a href="${e.href}">
                    <span>${e.title}</span>
                    <span data-slot="hint">${e.description}</span>
                  </a>
                </ui-navigation-menu-link>
              </li>`).join(``)}
            </ul>
          </ui-navigation-menu-content>
        </ui-navigation-menu-item>
        <ui-navigation-menu-item value="components">
          <ui-navigation-menu-trigger>
            <button>
              Components
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content>
            <ui-navigation-menu orientation="vertical">
              <ui-navigation-menu-list>
                ${i.map(t=>`
                <ui-navigation-menu-item value="${t.value}">
                  <ui-navigation-menu-trigger>
                    <button>
                      ${t.label}
                      ${e(n,{"aria-hidden":`true`}).outerHTML}
                    </button>
                  </ui-navigation-menu-trigger>
                  <ui-navigation-menu-content side-offset="9" align-offset="-5">
                    <ul>
                      ${t.links.map(e=>`
                      <li>
                        <ui-navigation-menu-link>
                          <a href="${e.href}">${e.title}</a>
                        </ui-navigation-menu-link>
                      </li>`).join(``)}
                    </ul>
                  </ui-navigation-menu-content>
                </ui-navigation-menu-item>`).join(``)}
              </ui-navigation-menu-list>
            </ui-navigation-menu>
          </ui-navigation-menu-content>
        </ui-navigation-menu-item>
      </ui-navigation-menu-list>
      <ui-navigation-menu-viewport side-offset="8"></ui-navigation-menu-viewport>
    </ui-navigation-menu>
  `}export{a as mount};