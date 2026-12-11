import{a as u,l}from"../chunks/chunk-V4LHUZ3D.js";var c=[{value:"returns",question:"What is your return policy?",answer:"Return any unused item within 30 days. Once it reaches us, your refund is on its way."},{value:"refunds",question:"How long do refunds take?",answer:"Refunds reach your card within 5 to 7 business days after we receive the item."},{value:"shipping",question:"Do you ship internationally?",answer:"We ship to 40 countries. Duties are included in the price at checkout."},{value:"tracking",question:"How do I track my order?",answer:"Every shipping email has a tracking link. You'll also find it under Orders."},{value:"exchange",question:"Can I exchange an item for another size?",answer:"Yes. Start a return, choose Exchange and pick the new size. Shipping is free."},{value:"gift",question:"Can I send an order as a gift?",answer:"Add a gift note at checkout and we'll leave the prices off the packing slip."}];function p(e,a){let t=a.trim().toLowerCase();return!t||e.question.toLowerCase().includes(t)||e.answer.toLowerCase().includes(t)}function f(e,a){let t=a.trim().toLowerCase();if(!t)return[{text:e,match:!1}];let r=[],n=0;for(let i=e.toLowerCase().indexOf(t);i!==-1;)i>n&&r.push({text:e.slice(n,i),match:!1}),r.push({text:e.slice(i,i+t.length),match:!0}),n=i+t.length,i=e.toLowerCase().indexOf(t,n);return n<e.length&&r.push({text:e.slice(n),match:!1}),r}var d=e=>e.replace(/[&<>"']/g,a=>`&#${a.charCodeAt(0)};`),h=(e,a)=>f(e,a).map(t=>t.match?`<mark>${d(t.text)}</mark>`:d(t.text)).join("");function m(e){e.hasChildNodes()||(e.innerHTML=`
    <div>
      <div data-slot="controls">
        <input type="search" aria-label="Search questions" placeholder="Search questions\u2026" />
      </div>
      <ui-accordion multiple>
        ${c.map(r=>`
              <ui-accordion-item value="${r.value}">
                <ui-accordion-header>
                  <h3>
                    <ui-accordion-trigger>
                      <button type="button" aria-expanded="false">
                        <span>${r.question}</span>
                        ${u(l,{"aria-hidden":"true"}).outerHTML}
                      </button>
                    </ui-accordion-trigger>
                  </h3>
                </ui-accordion-header>
                <ui-accordion-panel hidden>
                  ${r.answer}
                </ui-accordion-panel>
              </ui-accordion-item>`).join("")}
      </ui-accordion>
      <p data-slot="hint" role="status"></p>
    </div>
  `);let a=e.querySelector("ui-accordion"),t=e.querySelector("[role=status]");e.querySelector("input").addEventListener("input",r=>{let n=r.target.value,i=c.filter(o=>p(o,n));for(let o of c){let s=a.querySelector(`ui-accordion-item[value="${o.value}"]`);s.hidden=!i.includes(o),s.querySelector("button > span").innerHTML=h(o.question,n),s.querySelector("ui-accordion-panel").innerHTML=h(o.answer,n)}a.value=n.trim()?i.map(o=>o.value):[],t.textContent=i.length?"":`No questions match \u201C${n}\u201D.`})}export{m as mount};
