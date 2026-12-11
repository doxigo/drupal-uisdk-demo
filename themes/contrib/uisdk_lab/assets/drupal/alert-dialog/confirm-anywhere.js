import{a as i}from"../chunks/chunk-M6JXTHZX.js";import{a as e}from"../chunks/chunk-EY4UNVZD.js";function c(t){t.hasChildNodes()||(t.innerHTML=`
    <button type="button">Archive Project</button>
    <ui-overlay-host></ui-overlay-host>
  `),t.querySelector("button").addEventListener("click",async()=>{let o=await e({title:"Archive this project?",description:"It moves to Archived, and you can restore it anytime.",confirmLabel:"Archive"});i(t,o?"Archived the project":"Kept the project")})}export{c as mount};
