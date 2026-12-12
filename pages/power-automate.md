---
title: Power Automate
keywords: power automate, flow, odata, dataverse, sharepoint
summary: Power Automate is a Microsoft tool that allows users to automate workflows, streamline repetitive tasks, and integrate apps and services across an organization. It connects to various data sources, enabling real-time process automation.
permalink: power-automate.html
group: power-automate
reading_topic: Power Automate
redirect_from:
  - /mydoc_powerautomate.html
---

## General {#general}

### 📚 Documentation
* <a href="https://www.youtube.com/watch?v=KVnfWsO1Fhs" target="_blank" rel="noopener noreferrer">Create dynamic Word documents</a>
* <a href="https://learn.microsoft.com/en-us/connectors/custom-connectors/define-openapi-definition" target="_blank" rel="noopener noreferrer">Create a custom connector from an OpenAPI definition</a>

### Functions reference
* `formatNumber(number, 'D3')` to convert an integer into a 3-digit number: <a href="https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference#formatNumber" target="_blank" rel="noopener noreferrer">Microsoft doc</a>
* `(date gt '2025-01-01T00:00:00Z') and (date lt '2025-12-31T00:00:00Z')` to compare dates

## Common issues {#common-issues}

### Error 403 with a Service Principal flow connection
To fix this issue, create the flow connection using PAC CLI (<a href="https://learn.microsoft.com/fr-fr/power-platform/developer/cli/introduction?tabs=windows" target="_blank" rel="noopener noreferrer">Install PAC</a>):
```powershell
pac auth create  https://organisationName.crm4.dynamics.com/
pac connection create -env https://organisationName.crm4.dynamics.com/ -t tenantId -a appId -cs clientSecret -n "Name of the application"
```

## Dataverse {#dataverse}

### Expand a query
{% include note.html content="Always use the schema name of the lookup field or of the many-to-many relationship." %}

```text
cor_ProducteurDechetTiers($select=name,),owninguser($select=title,mobilephone),cor_ContratBiogaz_Account_Account($select=name; $orderby=createdon desc; $top=1)
```

### Get the value of a lookup field with the Dataverse connector
Write the following expression in an “Apply to each” loop:
```text
items('Apply_to_each')?[_my_field_value@OData.Community.Display.V1.FormattedValue]
```

### Set a lookup field with the Dataverse connector
Write the following expression: `/entityPluralName(recordId)`

{% include image.html file="powerautomate_setlookupfield.png" max-width="45%" %}

## SharePoint {#sharepoint}

### OData queries
* `FSObjType eq 0` to retrieve only files
* <a href="https://learn.microsoft.com/en-us/sharepoint/dev/business-apps/power-automate/guidance/working-with-get-items-and-get-files" target="_blank" rel="noopener noreferrer">Get items/files properties</a>

### 📚 API
{% include image.html file="powerautomate_updateSharepointItem.png" max-width="60%" %}

### Useful methods
* <a href="/Documentation/zip/PowerPlatformSolution/checkIfASharepointColumnHasChanged.zip" target="_blank" rel="noopener noreferrer">Check if a SharePoint column has changed</a>
