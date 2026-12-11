import{a,n as t}from"../chunks/chunk-V4LHUZ3D.js";var i=[{value:"planets",label:"Planets",children:[{value:"mercury",label:"Mercury"},{value:"venus",label:"Venus"},{value:"earth",label:"Earth",children:[{value:"moon",label:"The Moon"}]},{value:"mars",label:"Mars",children:[{value:"phobos",label:"Phobos"},{value:"deimos",label:"Deimos"}]}]},{value:"dwarf-planets",label:"Dwarf planets",children:[{value:"ceres",label:"Ceres"},{value:"pluto",label:"Pluto",children:[{value:"charon",label:"Charon"}]}]}];function u(e){let r="";for(let l of e)r+=`
      <ui-tree-item value="${l.value}">
        <ui-tree-item-label>
          ${l.children?`<ui-tree-item-indicator>${a(t,{"aria-hidden":"true"}).outerHTML}</ui-tree-item-indicator>`:""}
          ${l.label}
        </ui-tree-item-label>
        ${l.children?`<ui-tree-group>${u(l.children)}</ui-tree-group>`:""}
      </ui-tree-item>`;return r}function o(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-tree aria-label="Solar system" hidden-until-found>
      ${u(i)}
    </ui-tree>
  `),e.querySelector("ui-tree").items=i}export{o as mount};
