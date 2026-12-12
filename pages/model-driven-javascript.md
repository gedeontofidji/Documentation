---
title: JavaScript & ribbon
keywords: javascript, js, ribbon, ribbon workbench, client api, fetchxml
permalink: model-driven-javascript.html
group: model-driven
reading_topic: Model-driven apps
---

## Documentation {#documentation}
* <a href="https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/reference" target="_blank" rel="noopener noreferrer">JavaScript API</a>
* <a href="https://github.com/gedeontofidji/Tbs/blob/main/BOOST/Cve.Xrm/System/Cve.Xrm.WebResources/cve_/Scripts/Ribbon/IntrantAmont.js" target="_blank" rel="noopener noreferrer">Call a custom API</a>
* <a href="https://github.com/gedeontofidji/JavaScript/blob/main/Shared/Form.js" target="_blank" rel="noopener noreferrer">Form.js functions</a>
* <a href="https://learn.microsoft.com/en-us/previous-versions/dynamicscrm-2016/developers-guide/gg309332(v=crm.8)" target="_blank" rel="noopener noreferrer">CRM parameters for ribbon actions</a>
* <a href="https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/commanding-scopes" target="_blank" rel="noopener noreferrer">Scopes for modern commands</a> (App scope allows you to create visibility rules)
* <a href="https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/pass-data-page-parameter-ribbon-actions" target="_blank" rel="noopener noreferrer">Call JavaScript from a ribbon passing the formContext</a>. In the portal, call your function `Cor.Ribbon.EntityName.Function`.

## Debugging {#debugging}
* Press `Fn+F12` to open the debug console.
* To help you debug, you can display an alert popup, write a message in the debug console, or stop the code at a specific moment:

```javascript
alert("Field updated successfully with the value: " + nom);
console.log("Field updated successfully with the value: " + nom);
debugger;
```

## Create a dynamic ribbon button {#dynamic-ribbon-button}
A flyout button whose items are built from the record's table, with Ribbon Workbench (XrmToolBox).

### 1. Add a flyout button
In Ribbon Workbench, drag and drop the flyout button in the form section of the ribbon.

### 2. Define two functions
Define two functions in your JavaScript file (<a href="/Documentation/javascript/dynamicribbon.js" target="_blank" rel="noopener noreferrer">see the code here</a>):
* `populateRibbonMenu`: generates the dynamic button items. Using FetchXML, you can retrieve the records to show in the items. You can add a subgrid in the form to associate teams to the record, and display button items only to users who belong to those linked teams.
* `populateRibbonClick`: handles click events on those items. Define here the actions you want to execute when a user clicks an item.

{% include tip.html content="To simplify your FetchXML creation, use a table view to define filters. Then download the FetchXML from the view for use in your code. This also helps you identify the names of linked entity relationships more easily." file="downloadfetchxml.png" max-width="85%" %}

### 3. Create two commands
Create two commands linked to your JavaScript functions.

{% include image.html file="clickribbonmenucommand.png" max-width="100%" %}
{% include image.html file="populateribbonmenucommand.png" max-width="100%" %}

### 4. Set the button parameters
{% include image.html file="flyoutbutton.png" max-width="100%" %}

{% include warning.html content="By default, the flyout button will not appear after reopening Ribbon Workbench. To fix this, export the solution as unmanaged and edit customizations.xml to change `Location=\"Mscrm.Form.entityLogicalName.MainTab.Save.Controls._children\"` to `Location=\"Mscrm.Form.entityLogicalName.MainTab.ModernClient.Controls._children\"`. Reimport the solution." %}
