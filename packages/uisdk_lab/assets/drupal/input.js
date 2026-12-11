import{a as n}from"./chunks/chunk-M6JXTHZX.js";import{a as t,wa as u}from"./chunks/chunk-V4LHUZ3D.js";function o(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field name="website">
      <ui-field-label>Website</ui-field-label>
      <ui-input-group>
        <span>https://</span>
        <ui-input>
          <input placeholder="example.com" value="hollisgrant.com" />
        </ui-input>
        <ui-input-clear>
          <button type="button" aria-label="Clear website">
            ${t(u,{"aria-hidden":"true"}).outerHTML}
          </button>
        </ui-input-clear>
      </ui-input-group>
      <ui-field-description>Shown on your public profile.</ui-field-description>
    </ui-field>
  `),e.querySelector("ui-input").addEventListener("valuechange",l=>{let{value:i,reason:a}=l.detail;n(e,`${i?`\u201C${i}\u201D`:"Empty"} (${a})`)})}export{o as mount};
