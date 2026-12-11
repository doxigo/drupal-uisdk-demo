import"../chunks/select-BD3qzeJx.js";import"../chunks/hover-card-BCjoUanN.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";import{t as n}from"../chunks/chevron-down-DEpoDgUF.js";var r=[{value:`top`,label:`Top`},{value:`right`,label:`Right`},{value:`bottom`,label:`Bottom`},{value:`left`,label:`Left`}],i=[{value:`start`,label:`Start`},{value:`center`,label:`Center`},{value:`end`,label:`End`}],a=(r,i,a,o)=>`
  <ui-select data-control="${r}" default-value="${o}">
    <ui-select-label>${i}</ui-select-label>
    <ui-select-trigger>
      <button>
        <ui-select-value></ui-select-value>
        ${e(n,{"aria-hidden":`true`}).outerHTML}
      </button>
    </ui-select-trigger>
    <ui-select-content hidden>
      ${a.map(n=>`
            <ui-select-item value="${n.value}">
              ${n.label}
              <ui-select-item-indicator>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-select-item-indicator>
            </ui-select-item>
          `).join(``)}
    </ui-select-content>
  </ui-select>
`;function o(e){e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${a(`side`,`Side`,r,`bottom`)}
        ${a(`align`,`Align`,i,`center`)}
      </div>
      <ui-hover-card>
        <ui-hover-card-trigger><a href="https://example.com/people/ines">@ines</a></ui-hover-card-trigger>
        <ui-hover-card-content hidden side="bottom" align="center" side-offset="10">
          <ui-hover-card-arrow></ui-hover-card-arrow>
          <p>Inès Moreau</p>
          <p>Product designer. Leads the checkout redesign.</p>
        </ui-hover-card-content>
      </ui-hover-card>
    </div>
  `;let t=e.querySelector(`ui-hover-card-content`);for(let n of e.querySelectorAll(`ui-select`))n.addEventListener(`valuechange`,e=>{e.detail.value&&t.setAttribute(n.dataset.control,String(e.detail.value))})}export{o as mount};