import{c as u}from"../chunks/chunk-2GAAPPZI.js";import{a as n}from"../chunks/chunk-M6JXTHZX.js";import{a as i,k as o}from"../chunks/chunk-V4LHUZ3D.js";var b=["Explain ",{type:"file",value:"src/routes.ts",label:"routes.ts"}," in two sentences."];function f(e){let a=crypto.randomUUID();e.hasChildNodes()||(e.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${i(o,{"aria-hidden":"true"}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Disabled
        </label>
        <label data-slot="label">
          <ui-checkbox>
            <ui-checkbox-indicator>${i(o,{"aria-hidden":"true"}).outerHTML}</ui-checkbox-indicator>
          </ui-checkbox>
          Read-only
        </label>
      </div>
      <div data-slot="stack">
        <ui-field>
          <ui-field-label>Prompt</ui-field-label>
          <ui-token-input form="${a}" name="prompt" required value="${u(b)}">
            <ui-token-input-editor></ui-token-input-editor>
          </ui-token-input>
        </ui-field>
        <form id="${a}" data-slot="row">
          <button type="submit" data-variant="solid">Submit</button>
          <button type="reset">Reset</button>
        </form>
      </div>
    </div>
  `);let d=e.querySelector("ui-field"),r=e.querySelector("ui-token-input"),[c,s]=e.querySelectorAll("ui-checkbox");c.addEventListener("checkedchange",t=>{d.toggleAttribute("disabled",t.detail.value===!0)}),s.addEventListener("checkedchange",t=>{r.toggleAttribute("read-only",t.detail.value===!0)});let l=e.querySelector("form");l.addEventListener("submit",t=>{t.preventDefault(),n(e,`Submitted ${new FormData(l).get("prompt")??""}`)})}export{f as mount};
