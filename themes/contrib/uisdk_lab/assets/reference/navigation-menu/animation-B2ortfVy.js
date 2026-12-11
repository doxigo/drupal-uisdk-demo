import"../chunks/navigation-menu-uxm6T7-L.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{title:`Introduction`,href:`#`,description:`Unstyled components with one core for every framework.`},{title:`Installation`,href:`#`,description:`Add the package for your framework and render your first part.`},{title:`Styling`,href:`#`,description:`Style parts with data attributes, CSS variables and any CSS.`}],i=[{title:`Alert Dialog`,href:`#`,description:`Asks for a decision before anything else on the page can be used.`},{title:`Hover Card`,href:`#`,description:`A preview of what a link points to, for people who pause on it.`},{title:`Progress`,href:`#`,description:`Shows how far along a task is, like an upload.`},{title:`Scroll Area`,href:`#`,description:`Scrolls its content with scrollbars you can style.`},{title:`Tabs`,href:`#`,description:`Shows one panel of content at a time, picked from a list of tabs.`},{title:`Tooltip`,href:`#`,description:`A short label for a control, shown on hover or keyboard focus.`}];function a(a){a.innerHTML=`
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
            <ul data-slot="grid">
              ${i.map(e=>`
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
      </ui-navigation-menu-list>
      <ui-navigation-menu-viewport side-offset="8" data-variant="slide"></ui-navigation-menu-viewport>
    </ui-navigation-menu>
  `;let o=a.querySelector(`ui-navigation-menu`);o.addEventListener(`valuechange`,e=>{n(a,e.detail.value?`Showing ${e.detail.value}`:`Closing`)}),o.addEventListener(`openchangecomplete`,e=>{n(a,e.detail.value?`Finished opening`:`Finished closing`)})}export{a as mount};