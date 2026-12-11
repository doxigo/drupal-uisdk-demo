import"../chunks/combobox-DhS9cUL5.js";import{t as e}from"../chunks/createElement-2t5uZz0W.js";import{t}from"../chunks/arrow-right-BhN7HviK.js";import{t as n}from"../chunks/check-BSYQwjAk.js";import{t as r}from"../chunks/chevron-down-DEpoDgUF.js";import{t as i}from"../chunks/circle-check-U4T8yScl.js";import{t as a}from"../chunks/circle-DT-_IW7M.js";var o=[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`m15 9-6 6`}],[`path`,{d:`m9 9 6 6`}]];function s(s){s.innerHTML=`
    <ui-combobox>
      <div data-slot="stack">
        <ui-combobox-label>Status</ui-combobox-label>
        <div id="combobox-icons-field" data-slot="row">
          <ui-combobox-value-icon></ui-combobox-value-icon>
          <ui-combobox-input>
            <input placeholder="Select a status" />
          </ui-combobox-input>
          <ui-combobox-trigger>
            <button aria-label="Show statuses">${e(r,{"aria-hidden":`true`}).outerHTML}</button>
          </ui-combobox-trigger>
        </div>
      </div>
      <ui-combobox-content hidden anchor="#combobox-icons-field">
        <ui-combobox-empty>No statuses found.</ui-combobox-empty>
        <ui-combobox-list>
          <ui-combobox-item value="backlog" label="Backlog">
            <ui-combobox-item-icon>${e(a,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-icon>
            <ui-combobox-item-text>Backlog</ui-combobox-item-text>
            <ui-combobox-item-indicator>${e(n,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
          <ui-combobox-item value="in-progress" label="In progress">
            <ui-combobox-item-icon mirror>${e(t,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-icon>
            <ui-combobox-item-text>In progress</ui-combobox-item-text>
            <ui-combobox-item-indicator>${e(n,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
          <ui-combobox-item value="done" label="Done">
            <ui-combobox-item-icon>${e(i,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-icon>
            <ui-combobox-item-text>Done</ui-combobox-item-text>
            <ui-combobox-item-indicator>${e(n,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
          <ui-combobox-item value="canceled" label="Canceled">
            <ui-combobox-item-icon>${e(o,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-icon>
            <ui-combobox-item-text>Canceled</ui-combobox-item-text>
            <ui-combobox-item-indicator>${e(n,{"aria-hidden":`true`}).outerHTML}</ui-combobox-item-indicator>
          </ui-combobox-item>
        </ui-combobox-list>
      </ui-combobox-content>
    </ui-combobox>
  `}export{s as mount};