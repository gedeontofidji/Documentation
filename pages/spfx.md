---
title: SPFx
keywords: spfx, sharepoint framework, typescript, react, nvm, heft, field customizer
permalink: spfx.html
group: sharepoint
redirect_from:
  - /mydoc_sharepoint_spfx.html
---

## General {#general}
SPFx is JavaScript running directly in the browser. Microsoft implemented a complete framework using this stack:
* TypeScript: a typed JavaScript that compiles into JavaScript
* Node.js: enables running JavaScript on the server and running scripts such as yeoman (yo) or heft
* VS Code
* Libraries: React (UI), PnP (SharePoint interactions), Office UI Fabric (graphic components like buttons and lists)

Managing this entire stack can lead to version compatibility issues between tools. To resolve this, you can use <a href="https://www.nvmnode.com/fr/" target="_blank" rel="noopener noreferrer">NVM</a> to switch between multiple Node.js versions.

### ⚙️ Structure
* `.ts`: `onInit()` is called once at the start, then `onRenderCell()` generates the HTML for each row and React inserts that HTML into the webpage.

### 🔗 Useful links
* <a href="https://learn.microsoft.com/en-us/sharepoint/dev/spfx/web-parts/basics/use-web-parts-full-width-column" target="_blank" rel="noopener noreferrer">Use web parts with the full-width column</a>
* <a href="https://learn.microsoft.com/en-us/sharepoint/dev/spfx/debug-in-vscode" target="_blank" rel="noopener noreferrer">Debug in Visual Studio Code</a>
* <a href="https://developer.microsoft.com/en-us/fluentui#/get-started" target="_blank" rel="noopener noreferrer">Fluent UI React</a>
* <a href="https://developer.microsoft.com/en-us/fluentui#/styles/web/icons" target="_blank" rel="noopener noreferrer">Fluent UI Icons</a>
* <a href="https://github.com/DamoBird365/microsoft-cloud-icons" target="_blank" rel="noopener noreferrer">Microsoft Product Icons</a>
* <a href="https://pnp.github.io/pnpjs/" target="_blank" rel="noopener noreferrer">PnPjs for consuming SharePoint, Graph, and Office 365 REST APIs</a>
* <a href="https://pnp.github.io/sp-dev-fx-controls-react/" target="_blank" rel="noopener noreferrer">PnP SPFx controls</a>

### ⌨️ Commands & shortcuts
* `Ctrl + J`: open the terminal
* `Ctrl + Space`: view component properties
* `/** Icon used for the edit button */`: display IntelliSense tooltips on hover
* `npm ls @microsoft/sp-core-library --depth=0`: get the installed version of SPFx
* `node -v`: get the installed version of Node.js
* `npm ls typescript --depth=0`: get the installed version of TypeScript
* `npm ls react react-dom --depth=0`: get the installed version of React
* `npm list @rushstack/heft`: get the installed version of heft
* <a href="https://www.nvmnode.com/cli/" target="_blank" rel="noopener noreferrer">NVM commands</a>
* `heft clean` (optional) → `heft build --production` (compiles TypeScript into JavaScript) → `heft package-solution --production` (creates the sppkg package in the sharepoint/solution folder)
* `heft start`: runs your component locally

### 🛠️ Create the App Catalog on a SharePoint site using PowerShell
```powershell
# Check if the module is already installed
Get-Module -ListAvailable -Name Microsoft.Online.SharePoint.PowerShell
Install-Module -Name Microsoft.Online.SharePoint.PowerShell -Scope CurrentUser
Import-Module Microsoft.Online.SharePoint.PowerShell
# Connect with admin access
Connect-SPOService -Url https://tenantName-admin.sharepoint.com
# Create the App Catalog for the target site
Add-SPOSiteCollectionAppCatalog -Site https://tenantName.sharepoint.com/sites/siteName
```

### 💡 Tips
* Document project versions in README.md
* `package-lock.json` lists all packages of the component. For backups, include all folders except `node_modules`: this very heavy folder contains only libraries, not your code. You can reinstall the packages with `npm install`.

## Installing NVM {#installing-nvm}
{% include note.html content="If Node.js is already installed, you must uninstall it before installing NVM. Note the version of Node.js you currently use, to be able to install it again later." %}

1. Once NVM is installed, update the `environment variable` and `path` (see the screenshots below)
2. Run `nvm install xx.xx.x` to install the right version of Node.js
3. Run `nvm use xx.xx.x` to use that version
4. Run `npm install @rushstack/heft yo @microsoft/generator-sharepoint --global`

{% include image.html file="nvm_environmentVariable.png" max-width="40%" %}
{% include image.html file="nvm_environmentVariable_path.png" max-width="40%" %}

## Field Customizer {#field-customizer}
1. Create a folder and open it in VS Code
2. Run `yo @microsoft/sharepoint`

{% include image.html file="sharepoint_fieldCustomizer.png" max-width="70%" %}

### ⚙️ Structure
* `config/serve.json`: needs to be updated to test your component locally.
* `sharepoint/assets/elements.xml`: is only used to create SharePoint columns and can then be deleted.

### 🔌 Link a component to a SharePoint field
1. Run this query to fetch the existing field's properties: `https://tenantName.sharepoint.com/sites/siteName/_api/web/fields/getbyinternalnameortitle('fieldInternalName')?$select=ClientSideComponentId,InternalName,TypeAsString,Group`
2. Update the config files:
   * `sharepoint/assets/elements.xml`
   * `src/extensions/{componentName}/{componentName}FieldCustomizer.manifest.json`

If ClientSideComponentId isn't defined, you can set it with the following request:

{% include image.html file="sharepoint_editFieldCustomizer.png" max-width="60%" %}

## CSS {#css}
* `{ whiteSpace: pre-line }`: renders line breaks (\r\n)
* `{ whiteSpace: normal }`: displays long text across multiple lines without \r\n
