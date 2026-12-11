import"../chunks/navigation-menu-uxm6T7-L.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";import{log as n}from"../shared/log-DJU3a264.js";var r=[{title:`Introduction`,href:`#introduction`,description:`Unstyled components with one core for every framework.`},{title:`Installation`,href:`#installation`,description:`Add the package for your framework and render your first part.`},{title:`Styling`,href:`#styling`,description:`Style parts with data attributes, CSS variables and any CSS.`}];function i(i){i.innerHTML=`
    <ui-navigation-menu aria-label="Docs">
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
                  <a href="${e.href}" data-router>
                    <span>${e.title}</span>
                    <span data-slot="hint">${e.description}</span>
                  </a>
                </ui-navigation-menu-link>
              </li>`).join(``)}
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
  `;function a(e){for(let t of i.querySelectorAll(`ui-navigation-menu-link`))t.toggleAttribute(`current`,t.querySelector(`a`).getAttribute(`href`)===e)}for(let e of i.querySelectorAll(`a[data-router]`))e.addEventListener(`click`,t=>{t.preventDefault();let r=e.getAttribute(`href`);a(r),n(i,`Navigated to ${r}`)});a(`#introduction`)}export{i as mount};