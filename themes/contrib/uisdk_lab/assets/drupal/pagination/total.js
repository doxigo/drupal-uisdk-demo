import{a as o}from"../chunks/chunk-M6JXTHZX.js";import{B as g,a as e,m as u,n as s}from"../chunks/chunk-V4LHUZ3D.js";function m(i){i.hasChildNodes()||(i.innerHTML=`
    <div data-slot="stack">
      <div data-slot="row">
        <p>Showing 21\u201340 of 95</p>
        <label data-slot="label">
          Rows per page
          <select>
            <option value="10">10</option>
            <option value="20" selected>20</option>
            <option value="50">50</option>
          </select>
        </label>
      </div>
      <ui-pagination aria-label="Pagination" total="95" page-size="20" default-page="2">
        <ui-pagination-list>
          <ui-pagination-item>
            <ui-pagination-previous>
              <button data-variant="ghost">
                ${e(u,{"aria-hidden":"true"}).outerHTML}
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
              <ui-pagination-ellipsis>${e(g,{"aria-hidden":"true"}).outerHTML}</ui-pagination-ellipsis>
            </ui-pagination-item>
          </template>
          <ui-pagination-item>
            <ui-pagination-next>
              <button data-variant="ghost">
                <span data-slot="visually-hidden">Next</span>
                ${e(s,{"aria-hidden":"true"}).outerHTML}
              </button>
            </ui-pagination-next>
          </ui-pagination-item>
        </ui-pagination-list>
      </ui-pagination>
    </div>
  `);let n=i.querySelector("ui-pagination"),a=i.querySelector("select"),l=t=>{let p=Number(a.value);i.querySelector("p").textContent=`Showing ${(t-1)*p+1}\u2013${Math.min(t*p,95)} of 95`};n.addEventListener("pagechange",t=>{l(t.detail.value),t.detail.reason!=="imperative"&&o(i,`Page ${t.detail.value}`)}),a.addEventListener("change",()=>{n.setAttribute("page-size",a.value),n.page=1,l(1),o(i,`${a.value} rows per page`)})}export{m as mount};
