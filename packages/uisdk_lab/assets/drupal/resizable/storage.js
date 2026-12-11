(()=>{const i={getItem:s=>sessionStorage.getItem(s),setItem:(s,e)=>sessionStorage.setItem(s,e)};function a(s){const e=s.querySelector("ui-resizable");e.storage=i,e.setAttribute("auto-save-id","docs-storage"),e.hasChildNodes()||(e.innerHTML=`
    <ui-resizable-panel id="session-chats" default-size="35" min-size="20">
      <h3>Messages</h3>
      <ul>
        <li>In\xE8s Moreau</li>
        <li>Kofi Mensah</li>
        <li>Wren Takahashi</li>
      </ul>
    </ui-resizable-panel>
    <ui-resizable-handle aria-label="Resize messages"></ui-resizable-handle>
    <ui-resizable-panel id="session-thread" min-size="20">
      <h3>In\xE8s Moreau</h3>
      <span data-slot="hint">Can we move the review to Friday?</span>
    </ui-resizable-panel>
  `)}a(document.querySelector(".lab-example"));})();
