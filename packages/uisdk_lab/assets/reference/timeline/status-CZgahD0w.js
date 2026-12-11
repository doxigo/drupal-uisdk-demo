import"../chunks/timeline-tQlNSTiK.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/check-BSYQwjAk.js";var n=[{value:`placed`,title:`Order placed`,dateTime:`2026-11-01`,time:`Nov 1`,description:`We received your order.`,status:`complete`},{value:`packed`,title:`Packed`,dateTime:`2026-11-02`,time:`Nov 2`,description:`Your items left the shelf.`,status:`complete`},{value:`shipped`,title:`Shipped`,dateTime:`2026-11-03`,time:`Nov 3`,description:`On its way with the carrier.`,status:`current`},{value:`delivered`,title:`Delivered`,dateTime:`2026-11-05`,time:`Nov 5`,description:`Expected by Thursday.`,status:`upcoming`}];function r(r){r.innerHTML=`
    <div data-slot="stack">
      <div data-slot="controls">
        <button type="button">Go to Current Step</button>
      </div>
      <ui-timeline aria-label="Order status">
        ${n.map(n=>`
              <ui-timeline-item value="${n.value}" status="${n.status}">
                <ui-timeline-marker>${n.status===`complete`?e(t,{"aria-hidden":`true`}).outerHTML:``}</ui-timeline-marker>
                <ui-timeline-connector></ui-timeline-connector>
                <ui-timeline-title>${n.title}</ui-timeline-title>
                <ui-timeline-time><time datetime="${n.dateTime}">${n.time}</time></ui-timeline-time>
                <ui-timeline-description>${n.description}</ui-timeline-description>
              </ui-timeline-item>`).join(``)}
      </ui-timeline>
    </div>
  `;let i=r.querySelector(`ui-timeline`);r.querySelector(`[data-slot="controls"] button`).addEventListener(`click`,()=>i.api.focus(`shipped`))}export{r as mount};