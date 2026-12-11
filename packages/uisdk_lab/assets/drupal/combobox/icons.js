import{a as o,e as t,k as i,l as b,q as c,s as m,t as u}from"../chunks/chunk-V4LHUZ3D.js";function a(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Status</ui-combobox-label>
        <div id="combobox-icons-field" data-slot="row">
          <ui-combobox-value-icon></ui-combobox-value-icon>
          <ui-combobox-input>
            <input placeholder="Select a status" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show statuses">${o(b,{"aria-hidden":"true"}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden anchor="#combobox-icons-field">
        <ui-combobox-empty>No statuses found.</ui-combobox-empty>
        <ui-combobox-list>
          <ui-combobox-item value="backlog" label="Backlog">
            <ui-combobox-item-icon>${o(u,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-icon>
            <ui-combobox-item-text>Backlog</ui-combobox-item-text>
            <ui-combobox-item-indicator>${o(i,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
          <ui-combobox-item value="in-progress" label="In progress">
            <ui-combobox-item-icon mirror>${o(t,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-icon>
            <ui-combobox-item-text>In progress</ui-combobox-item-text>
            <ui-combobox-item-indicator>${o(i,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
          <ui-combobox-item value="done" label="Done">
            <ui-combobox-item-icon>${o(c,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-icon>
            <ui-combobox-item-text>Done</ui-combobox-item-text>
            <ui-combobox-item-indicator>${o(i,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
          <ui-combobox-item value="canceled" label="Canceled">
            <ui-combobox-item-icon>${o(m,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-icon>
            <ui-combobox-item-text>Canceled</ui-combobox-item-text>
            <ui-combobox-item-indicator>${o(i,{"aria-hidden":"true"}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `)}export{a as mount};
