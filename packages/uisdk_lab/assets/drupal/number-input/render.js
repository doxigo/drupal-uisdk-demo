import{T as r,_ as l,a as t}from"../chunks/chunk-V4LHUZ3D.js";function d(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-field>
      <ui-field-label>Temperature</ui-field-label>
      <ui-number-input default-value="-2" min="-20" max="40">
        <ui-number-input-group>
          <ui-number-input-decrement>
            <button aria-label="Colder">
              ${t(r,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-number-input-decrement>
          <ui-number-input-control>
            <input />
          </ui-number-input-control>
          <ui-number-input-increment>
            <button aria-label="Warmer"></button>
          </ui-number-input-increment>
        </ui-number-input-group>
      </ui-number-input>
    </ui-field>
  `);let n=e.querySelector("ui-number-input");n.format={style:"unit",unit:"celsius"};let a=e.querySelector('[aria-label="Colder"]'),m=e.querySelector('[aria-label="Warmer"]'),o=t(l,{"aria-hidden":"true"}).outerHTML,i=u=>{a.title=u===-20?"As cold as it goes":"Colder",m.innerHTML=u===40?"<span>Max</span>":o};n.addEventListener("valuechange",u=>i(u.detail.value)),i(n.value)}export{d as mount};
