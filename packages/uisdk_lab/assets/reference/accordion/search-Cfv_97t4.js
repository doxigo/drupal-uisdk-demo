import"../chunks/accordion-UQ2_Yakc.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/chevron-down-DEpoDgUF.js";var n=[{value:`returns`,question:`What is your return policy?`,answer:`Return any unused item within 30 days. Once it reaches us, your refund is on its way.`},{value:`refunds`,question:`How long do refunds take?`,answer:`Refunds reach your card within 5 to 7 business days after we receive the item.`},{value:`shipping`,question:`Do you ship internationally?`,answer:`We ship to 40 countries. Duties are included in the price at checkout.`},{value:`tracking`,question:`How do I track my order?`,answer:`Every shipping email has a tracking link. You'll also find it under Orders.`},{value:`exchange`,question:`Can I exchange an item for another size?`,answer:`Yes. Start a return, choose Exchange and pick the new size. Shipping is free.`},{value:`gift`,question:`Can I send an order as a gift?`,answer:`Add a gift note at checkout and we'll leave the prices off the packing slip.`}];function r(e,t){let n=t.trim().toLowerCase();return!n||e.question.toLowerCase().includes(n)||e.answer.toLowerCase().includes(n)}function i(e,t){let n=t.trim().toLowerCase();if(!n)return[{text:e,match:!1}];let r=[],i=0;for(let t=e.toLowerCase().indexOf(n);t!==-1;)t>i&&r.push({text:e.slice(i,t),match:!1}),r.push({text:e.slice(t,t+n.length),match:!0}),i=t+n.length,t=e.toLowerCase().indexOf(n,i);return i<e.length&&r.push({text:e.slice(i),match:!1}),r}var a=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),o=(e,t)=>i(e,t).map(e=>e.match?`<mark>${a(e.text)}</mark>`:a(e.text)).join(``);function s(i){i.innerHTML=`
    <div>
      <div data-slot="controls">
        <input type="search" aria-label="Search questions" placeholder="Search questions…" />
      </div>
      <ui-accordion multiple>
        ${n.map(n=>`
              <ui-accordion-item value="${n.value}">
                <ui-accordion-header>
                  <h3>
                    <ui-accordion-trigger>
                      <button type="button" aria-expanded="false">
                        <span>${n.question}</span>
                        ${e(t,{"aria-hidden":`true`}).outerHTML}
                      </button>
                    </ui-accordion-trigger>
                  </h3>
                </ui-accordion-header>
                <ui-accordion-panel hidden>
                  ${n.answer}
                </ui-accordion-panel>
              </ui-accordion-item>`).join(``)}
      </ui-accordion>
      <p data-slot="hint" role="status"></p>
    </div>
  `;let a=i.querySelector(`ui-accordion`),s=i.querySelector(`[role=status]`);i.querySelector(`input`).addEventListener(`input`,e=>{let t=e.target.value,i=n.filter(e=>r(e,t));for(let e of n){let n=a.querySelector(`ui-accordion-item[value="${e.value}"]`);n.hidden=!i.includes(e),n.querySelector(`button > span`).innerHTML=o(e.question,t),n.querySelector(`ui-accordion-panel`).innerHTML=o(e.answer,t)}a.value=t.trim()?i.map(e=>e.value):[],s.textContent=i.length?``:`No questions match “${t}”.`})}export{s as mount};