import{a as n}from"../chunks/chunk-M6JXTHZX.js";function s(t){let e=`publish-hint-${crypto.randomUUID()}`;t.hasChildNodes()||(t.innerHTML=`
    <div data-slot="stack">
      <ui-field>
        <ui-field-label>Title</ui-field-label>
        <ui-input>
          <input />
        </ui-input>
      </ui-field>
      <div data-slot="row">
        <ui-button disabled focusable-when-disabled>
          <button aria-describedby="${e}">Publish</button>
        </ui-button>
        <p id="${e}" data-slot="hint">Add a title to publish.</p>
      </div>
    </div>
  `);let i=t.querySelector("input"),d=t.querySelector("ui-button"),u=t.querySelector("p");i.addEventListener("input",()=>{let l=i.value.trim()!=="";d.disabled=!l,u.textContent=l?"Ready to publish.":"Add a title to publish."}),d.addEventListener("action",()=>n(t,`Published \u201C${i.value}\u201D`))}export{s as mount};
