import{a as o}from"./chunks/chunk-M6JXTHZX.js";import{B as e,a,m as t,n}from"./chunks/chunk-V4LHUZ3D.js";function r(i){i.hasChildNodes()||(i.innerHTML=`
    <ui-pagination aria-label="Pagination" page-count="10">
      <ui-pagination-list>
        <ui-pagination-item>
          <ui-pagination-previous>
            <button data-variant="ghost">
              ${a(t,{"aria-hidden":"true"}).outerHTML}
              <span data-slot="visually-hidden">Previous</span>
            </button>
          </ui-pagination-previous>
        </ui-pagination-item>
        <template>
          <ui-pagination-item>
            <ui-pagination-link>
              <button data-variant="ghost"></button>
            </ui-pagination-link>
          </ui-pagination-item>
        </template>
        <template data-ellipsis>
          <ui-pagination-item>
            <ui-pagination-ellipsis>${a(e,{"aria-hidden":"true"}).outerHTML}</ui-pagination-ellipsis>
          </ui-pagination-item>
        </template>
        <ui-pagination-item>
          <ui-pagination-next>
            <button data-variant="ghost">
              <span data-slot="visually-hidden">Next</span>
              ${a(n,{"aria-hidden":"true"}).outerHTML}
            </button>
          </ui-pagination-next>
        </ui-pagination-item>
      </ui-pagination-list>
    </ui-pagination>
  `),i.querySelector("ui-pagination").addEventListener("pagechange",u=>{let{value:p,reason:g}=u.detail;o(i,`Page ${p} (${g})`)})}export{r as mount};
