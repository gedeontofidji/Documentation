---
title: Canvas apps
keywords: canvas apps, power fx, sharepoint forms, patch
summary: "Canvas apps let users quickly build custom mobile or web apps using a drag-and-drop interface. They connect to many data sources and enable real-time data interaction, helping organizations simplify processes and boost productivity."
permalink: canvas-apps.html
group: canvas-apps
redirect_from:
  - /mydoc_canvaapps.html
---

## General {#general}

### 📚 Documentation
* <a href="https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/code-readability" target="_blank" rel="noopener noreferrer">Naming conventions</a>

### Code optimization
<a href="https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/code-optimization" target="_blank" rel="noopener noreferrer">Documentation</a>
* Limit the size and number of collections. Use the `ShowColumns` function to get only specific columns, and add the `Filter` function to get only relevant data.
* `Coalesce` function
* Enable DelayOutput for text controls

## SharePoint forms {#sharepoint-forms}

### 📚 Documentation
* <a href="https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/sharepoint-form-integration" target="_blank" rel="noopener noreferrer">SharePoint forms integration</a>
* <a href="{{ '/pdf/CustomFormsMigration.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer">Best practices for SharePoint custom forms (PDF)</a>

### 🚀 Deploy a SharePoint custom form from DEV to PROD
1. In DEV, go to List settings > Form settings > See versions and usage > Export package > Create as new
2. <a href="https://github.com/gedeontofidji/PowerShell/blob/main/CanvaApp/DeployFromDevToProd.ps1" target="_blank" rel="noopener noreferrer">Run this script in the folder where the exported package is</a>
3. In PROD, go to List settings > Form settings > Use the default SharePoint form > Delete custom form
4. Open the Power Apps portal in the environment where you want to migrate the SharePoint form > Import canvas app
5. In PROD, open the SharePoint form and publish it

{% include note.html content="PowerShell may not run the script because of the execution policy. In that case, create each script file manually by copying its content." %}

## Patch syntax {#patch-syntax}
* <a href="https://www.youtube.com/watch?v=g9ChYuTdNd4&t=867s" target="_blank" rel="noopener noreferrer">YouTube tutorial</a>

Yes/No column
```text
1  // Yes value. For No value use false
```

Choice column
```text
{Value: "choice value"}
```

Person column
```text
{
    Claims: Concatenate(
        "i:0#.f|membership|",
        User().Email // Person email
        ),
        Department: "",
        DisplayName: User().FullName,
        Email: User().Email, // Person email
        JobTitle: "",
        Picture: ""
}
```

Lookup column
```text
{
    Value: "val1", // Value of lookup column
    Id: 2 // Id of lookup column
}
```

Multi-select choice column
```text
Table(
    {Value: "choice value 1"},
    {Value: "choice value 2"} // keep adding multiple choices
   )
```

Managed metadata column
```text
{
    Label: "label",
    Path: "",
    TermGuid: "d30784d3-f4dc-46e2-b3ed-577b9ae5bea9", // Replace with term guid
    Value: "",
    WssId: 0
}
```
