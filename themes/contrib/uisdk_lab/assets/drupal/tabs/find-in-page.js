var t=[{value:"shipping",label:"Shipping",text:"Orders leave our warehouse within two working days. Express delivery arrives the next morning."},{value:"returns",label:"Returns",text:"Send anything back within 30 days. Opened electronics carry a restocking fee of 10 percent."},{value:"warranty",label:"Warranty",text:"Every product has a two-year warranty. Batteries are covered for one year from delivery."}];function n(a){a.hasChildNodes()||(a.innerHTML=`
    <ui-tabs default-value="shipping" hidden-until-found>
      <ui-tabs-list aria-label="Policies">
        ${t.map(e=>`
              <ui-tabs-tab value="${e.value}">
                <button type="button">${e.label}</button>
              </ui-tabs-tab>`).join("")}
      </ui-tabs-list>
      ${t.map((e,i)=>`<ui-tabs-panel value="${e.value}"${i>0?' hidden="until-found"':""}>${e.text}</ui-tabs-panel>`).join("")}
    </ui-tabs>
  `)}export{n as mount};
