var n={name:"shadcn",src:"https://github.com/shadcn.png"};function s(a){a.hasChildNodes()||(a.innerHTML=`
    <div data-slot="row">
      <ui-avatar>
        <img src="${n.src}" alt="${n.name}" />
        <ui-avatar-fallback><span aria-hidden="true">CN</span><span data-slot="visually-hidden">shadcn</span></ui-avatar-fallback>
      </ui-avatar>
    </div>
  `)}export{s as mount};
