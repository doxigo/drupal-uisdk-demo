import{a as t}from"../chunks/chunk-M6JXTHZX.js";import{G as a,a as i}from"../chunks/chunk-V4LHUZ3D.js";var s=[{value:"readme",label:"README.md"},{value:"package",label:"package.json"},{value:"tsconfig",label:"tsconfig.json"},{value:"index",label:"index.ts"},{value:"styles",label:"styles.css"},{value:"logo",label:"logo.svg"}];function n(l){l.hasChildNodes()||(l.innerHTML=`
    <ui-listbox multiple activation="automatic" default-value="readme" aria-label="Files">
      ${s.map(e=>`
            <ui-listbox-item value="${e.value}">
              <ui-listbox-item-icon>${i(a,{"aria-hidden":"true"}).outerHTML}</ui-listbox-item-icon>
              ${e.label}
            </ui-listbox-item>`).join("")}
    </ui-listbox>
  `),l.querySelector("ui-listbox").addEventListener("valuechange",e=>{t(l,`${e.detail.value.length} selected (${e.detail.reason})`)})}export{n as mount};
