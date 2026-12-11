import"../chunks/select-BD3qzeJx.js";import"../chunks/carousel-mGwUex21.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";import{t as r}from"../chunks/chevron-left-n_0hU_Tv.js";import{t as i}from"../chunks/chevron-right-C9isejyZ.js";var a=[{name:`Dunes`},{name:`Forest`},{name:`Glacier`},{name:`Canyon`},{name:`Meadow`},{name:`Harbor`}],o=[{value:`start`,label:`Start`},{value:`center`,label:`Center`},{value:`end`,label:`End`}];function s(s){s.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <ui-select default-value="center">
          <ui-select-label>Align</ui-select-label>
          <ui-select-trigger>
            <button>
              <ui-select-value></ui-select-value>
              ${e(n,{"aria-hidden":`true`}).outerHTML}
            </button>
          </ui-select-trigger>
          <ui-select-content hidden>
            ${o.map(n=>`
                  <ui-select-item value="${n.value}">
                    ${n.label}
                    <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
                  </ui-select-item>
                `).join(``)}
          </ui-select-content>
        </ui-select>
      </div>
      <ui-carousel aria-label="Photos" align="center" default-page="2">
        <div data-slot="row">
          <ui-carousel-previous>
            <button aria-label="Previous slide">${e(r,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-carousel-previous>
          <ui-carousel-viewport>
            <ui-carousel-content>
              ${a.map(e=>`<ui-carousel-item><div data-slot="tile">${e.name}</div></ui-carousel-item>`).join(``)}
            </ui-carousel-content>
          </ui-carousel-viewport>
          <ui-carousel-next>
            <button aria-label="Next slide">${e(i,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-carousel-next>
        </div>
      </ui-carousel>
    </div>
  `;let c=s.querySelector(`ui-carousel`);s.querySelector(`ui-select`).addEventListener(`valuechange`,e=>{e.detail.value&&c.setAttribute(`align`,String(e.detail.value))})}export{s as mount};