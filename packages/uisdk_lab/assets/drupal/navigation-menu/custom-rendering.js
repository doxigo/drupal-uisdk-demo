import{T as a,_ as o,a as i}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"guides",label:"Guides",links:[{title:"Introduction",href:"#",description:"Unstyled components with one core for every framework."},{title:"Installation",href:"#",description:"Add the package for your framework and render your first part."},{title:"Styling",href:"#",description:"Style parts with data attributes, CSS variables and any CSS."}]},{value:"components",label:"Components",links:[{title:"Alert Dialog",href:"#",description:"Asks for a decision before anything else on the page can be used."},{title:"Hover Card",href:"#",description:"A preview of what a link points to, for people who pause on it."},{title:"Progress",href:"#",description:"Shows how far along a task is, like an upload."},{title:"Scroll Area",href:"#",description:"Scrolls its content with scrollbars you can style."}]}];function l(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-navigation-menu aria-label="Main">
      <ui-navigation-menu-list>
        ${s.map(n=>`
        <ui-navigation-menu-item value="${n.value}">
          <ui-navigation-menu-trigger>
            <button>
              ${n.label}
              ${i(o,{"aria-hidden":"true"}).outerHTML}
              ${i(a,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content as-child>
            <section aria-label="${n.label}">
              <p data-slot="hint">
                <span data-hide="motion">Opened</span>
                <span data-show="from-end">Moved in from-end</span>
                <span data-show="from-start">Moved in from-start</span>
              </p>
              <ul>
                ${n.links.map((t,r)=>`
                <li>
                  <ui-navigation-menu-link${r===0?" current":""}>
                    <a href="${t.href}">
                      <span>${t.title}</span>
                      <span data-slot="hint" data-show="current">You're here</span>
                    </a>
                  </ui-navigation-menu-link>
                </li>`).join("")}
              </ul>
            </section>
          </ui-navigation-menu-content>
        </ui-navigation-menu-item>`).join("")}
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
  `)}export{l as mount};
