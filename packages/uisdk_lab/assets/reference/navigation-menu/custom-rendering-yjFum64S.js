import"../chunks/navigation-menu-uxm6T7-L.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/minus-CVcr7ea5.js";import{t as n}from"../chunks/plus-Dp79k_MV.js";var r=[{value:`guides`,label:`Guides`,links:[{title:`Introduction`,href:`#`,description:`Unstyled components with one core for every framework.`},{title:`Installation`,href:`#`,description:`Add the package for your framework and render your first part.`},{title:`Styling`,href:`#`,description:`Style parts with data attributes, CSS variables and any CSS.`}]},{value:`components`,label:`Components`,links:[{title:`Alert Dialog`,href:`#`,description:`Asks for a decision before anything else on the page can be used.`},{title:`Hover Card`,href:`#`,description:`A preview of what a link points to, for people who pause on it.`},{title:`Progress`,href:`#`,description:`Shows how far along a task is, like an upload.`},{title:`Scroll Area`,href:`#`,description:`Scrolls its content with scrollbars you can style.`}]}];function i(i){i.innerHTML=`
    <ui-navigation-menu aria-label="Main">
      <ui-navigation-menu-list>
        ${r.map(r=>`
        <ui-navigation-menu-item value="${r.value}">
          <ui-navigation-menu-trigger>
            <button>
              ${r.label}
              ${e(n,{"aria-hidden":`true`}).outerHTML}
              ${e(t,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content as-child>
            <section aria-label="${r.label}">
              <p data-slot="hint">
                <span data-hide="motion">Opened</span>
                <span data-show="from-end">Moved in from-end</span>
                <span data-show="from-start">Moved in from-start</span>
              </p>
              <ul>
                ${r.links.map((e,t)=>`
                <li>
                  <ui-navigation-menu-link${t===0?` current`:``}>
                    <a href="${e.href}">
                      <span>${e.title}</span>
                      <span data-slot="hint" data-show="current">You're here</span>
                    </a>
                  </ui-navigation-menu-link>
                </li>`).join(``)}
              </ul>
            </section>
          </ui-navigation-menu-content>
        </ui-navigation-menu-item>`).join(``)}
        <ui-navigation-menu-item value="pricing">
          <ui-navigation-menu-trigger disabled>
            <button>
              Pricing
              <span data-slot="badge" data-show="disabled">Soon</span>
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content>Plans for teams.</ui-navigation-menu-content>
        </ui-navigation-menu-item>
      </ui-navigation-menu-list>
      <ui-navigation-menu-viewport side-offset="8"></ui-navigation-menu-viewport>
    </ui-navigation-menu>
  `}export{i as mount};