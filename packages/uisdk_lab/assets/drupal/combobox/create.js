import{P as s,_ as b,a as i,k as c}from"../chunks/chunk-V4LHUZ3D.js";var l=["Bug","Feature","Documentation","Design","Performance","Security","Testing"];function d(e){return new Promise((o,a)=>setTimeout(()=>e.length>20?a(new Error("Labels are 20 characters at most.")):o(),800))}var m=e=>`
  <ui-combobox-item value="${e}">
    ${e}
    <ui-combobox-item-indicator>${i(c,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
  </ui-combobox-item>
`;function x(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-combobox multiple default-value="Bug">
      <div data-slot="stack">
        <ui-combobox-label>Labels</ui-combobox-label>
        <ui-combobox-chips>
          <ui-combobox-input>
            <input placeholder="Add or create a label\u2026" />
          </ui-combobox-input>
        </ui-combobox-chips>
      </div>
      <ui-combobox-content hidden>
        <ui-combobox-list>
          ${l.map(m).join("")}
          <ui-combobox-create min-length="2">
            ${i(s,{"data-slot":"spinner","data-show":"pending","aria-hidden":"true"}).outerHTML}
            <span data-show="pending">Creating \u201C<span data-query></span>\u201D\u2026</span>
            ${i(b,{"data-hide":"pending","aria-hidden":"true"}).outerHTML}
            <span data-slot="stack" data-hide="pending">
              <span>Create \u201C<span data-query></span>\u201D</span>
              <span data-error data-slot="hint"></span>
            </span>
          </ui-combobox-create>
        </ui-combobox-list>
      </ui-combobox-content>
      <template>
        <ui-combobox-chip>
          <ui-combobox-chip-remove><button type="button">\xD7</button></ui-combobox-chip-remove>
        </ui-combobox-chip>
      </template>
    </ui-combobox>
  `);let o=e.querySelector("ui-combobox"),a=e.querySelector("[data-error]");o.addEventListener("querychange",n=>{let t=n.detail.value.trim();for(let r of e.querySelectorAll("[data-query]"))r.textContent=t}),o.addEventListener("create",n=>{let{value:t,waitUntil:r}=n.detail;a.textContent="",r(d(t).then(()=>{e.querySelector("ui-combobox-create").insertAdjacentHTML("beforebegin",m(t)),o.value=[...o.value,t]},u=>{throw a.textContent=u.message,u}))})}export{x as mount};
