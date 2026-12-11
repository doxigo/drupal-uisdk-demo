var a=[{value:"xs",label:"XS"},{value:"s",label:"S"},{value:"m",label:"M"},{value:"l",label:"L"},{value:"xl",label:"XL",disabled:!0}];function i(e){e.hasChildNodes()||(e.innerHTML=`
    <ui-listbox orientation="horizontal" loop="false" default-value="m" aria-label="Size">
      ${a.map(l=>`
            <ui-listbox-item value="${l.value}"${l.disabled?" disabled":""}>${l.label}</ui-listbox-item>`).join("")}
    </ui-listbox>
  `)}export{i as mount};
