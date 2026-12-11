import{a,k as n,l as o}from"../chunks/chunk-V4LHUZ3D.js";var u=[{value:"top",label:"Top"},{value:"right",label:"Right"},{value:"bottom",label:"Bottom"},{value:"left",label:"Left"}],s=[{value:"start",label:"Start"},{value:"center",label:"Center"},{value:"end",label:"End"}],c=(e,l,t,i)=>`
  <ui-select data-control="${e}" default-value="${i}">
    <ui-select-label>${l}</ui-select-label>
    <ui-select-trigger>
      <button>
        <ui-select-value></ui-select-value>
        ${a(o,{"aria-hidden":"true"}).outerHTML}
      </button>
    </ui-select-trigger>
    <ui-select-content hidden>
      ${t.map(r=>`
            <ui-select-item value="${r.value}">
              ${r.label}
              <ui-select-item-indicator>${a(n,{"aria-hidden":"true"}).outerHTML}</ui-select-item-indicator>
            </ui-select-item>
          `).join("")}
    </ui-select-content>
  </ui-select>
`;function v(e){e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        ${c("side","Side",u,"bottom")}
        ${c("align","Align",s,"center")}
      </div>
      <ui-hover-card>
        <ui-hover-card-trigger><a href="https://example.com/people/ines">@ines</a></ui-hover-card-trigger>
        <ui-hover-card-content hidden side="bottom" align="center" side-offset="10">
          <ui-hover-card-arrow></ui-hover-card-arrow>
          <p>In\xE8s Moreau</p>
          <p>Product designer. Leads the checkout redesign.</p>
        </ui-hover-card-content>
      </ui-hover-card>
    </div>
  `);let l=e.querySelector("ui-hover-card-content");for(let t of e.querySelectorAll("ui-select"))t.addEventListener("valuechange",i=>{i.detail.value&&l.setAttribute(t.dataset.control,String(i.detail.value))})}export{v as mount};
