import{a as u}from"../chunks/chunk-M6JXTHZX.js";import{a as o,l as r}from"../chunks/chunk-V4LHUZ3D.js";var l=[{title:"Introduction",href:"#introduction",description:"Unstyled components with one core for every framework."},{title:"Installation",href:"#installation",description:"Add the package for your framework and render your first part."},{title:"Styling",href:"#styling",description:"Style parts with data attributes, CSS variables and any CSS."}];function g(t){t.hasChildNodes()||(t.innerHTML=`
    <ui-navigation-menu aria-label="Docs">
      <ui-navigation-menu-list>
        <ui-navigation-menu-item value="guides">
          <ui-navigation-menu-trigger>
            <button>
              Guides
              ${o(r,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-navigation-menu-trigger>
          <ui-navigation-menu-content>
            <ul>
              ${l.map(n=>`
              <li>
                <ui-navigation-menu-link>
                  <a href="${n.href}" data-router>
                    <span>${n.title}</span>
                    <span data-slot="hint">${n.description}</span>
                  </a>
                </ui-navigation-menu-link>
              </li>`).join("")}
            </ul>
          </ui-navigation-menu-content>
        </ui-navigation-menu-item>
        <ui-navigation-menu-item>
          <ui-navigation-menu-link>
            <a href="#components" data-router>Components</a>
          </ui-navigation-menu-link>
        </ui-navigation-menu-item>
      </ui-navigation-menu-list>
      <ui-navigation-menu-viewport side-offset="8"></ui-navigation-menu-viewport>
    </ui-navigation-menu>
  `);function e(n){for(let i of t.querySelectorAll("ui-navigation-menu-link"))i.toggleAttribute("current",i.querySelector("a").getAttribute("href")===n)}for(let n of t.querySelectorAll("a[data-router]"))n.addEventListener("click",i=>{i.preventDefault();let a=n.getAttribute("href");e(a),u(t,`Navigated to ${a}`)});e("#introduction")}export{g as mount};
