import"../chunks/navigation-menu-uxm6T7-L.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-right-C9isejyZ.js";var n=[{value:`guides`,label:`Guides`,links:[{title:`Introduction`,href:`#`,description:`Unstyled components with one core for every framework.`},{title:`Installation`,href:`#`,description:`Add the package for your framework and render your first part.`},{title:`Styling`,href:`#`,description:`Style parts with data attributes, CSS variables and any CSS.`}]},{value:`components`,label:`Components`,links:[{title:`Alert Dialog`,href:`#`,description:`Asks for a decision before anything else on the page can be used.`},{title:`Hover Card`,href:`#`,description:`A preview of what a link points to, for people who pause on it.`},{title:`Progress`,href:`#`,description:`Shows how far along a task is, like an upload.`},{title:`Scroll Area`,href:`#`,description:`Scrolls its content with scrollbars you can style.`}]}];function r(r){r.innerHTML=`
    <ui-navigation-menu aria-label="Sidebar" orientation="vertical">
      <ui-navigation-menu-list>
        ${n.map(n=>`
        <ui-navigation-menu-item value="${n.value}">
          <ui-navigation-menu-trigger>
            <button>
              ${n.label}
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content>
            <ul>
              ${n.links.map(e=>`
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
        </ui-navigation-menu-item>`).join(``)}
        <ui-navigation-menu-item>
          <ui-navigation-menu-link><a href="#">Docs</a></ui-navigation-menu-link>
        </ui-navigation-menu-item>
      </ui-navigation-menu-list>
      <ui-navigation-menu-viewport side-offset="8"></ui-navigation-menu-viewport>
    </ui-navigation-menu>
  `}export{r as mount};