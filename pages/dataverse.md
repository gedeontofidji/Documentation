---
title: Dataverse
keywords: dataverse, storage, web api
summary: "Dataverse is Microsoft’s cloud-based data platform that securely stores and manages data for use in Power Platform. It enables easy data modeling, integration, and automation without heavy coding."
permalink: dataverse.html
group: platform
reading_topic: Dataverse
redirect_from:
  - /mydoc_dataverse.html
---

## Useful links {#useful-links}
* <a href="https://learn.microsoft.com/en-us/ssms/" target="_blank" rel="noopener noreferrer">SQL Server Management Studio</a> allows you to connect and query Dataverse databases using SQL commands (<a href="https://www.youtube.com/watch?v=cv1l7EfG65o" target="_blank" rel="noopener noreferrer">Tutorial</a>).
* <a href="https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-and-use-dataflows" target="_blank" rel="noopener noreferrer">Create dataflows (Extract, Transform, Load)</a>

## Evolutions to come {#evolutions-to-come}
* <a href="https://learn.microsoft.com/en-us/power-apps/maker/data-platform/functions-overview" target="_blank" rel="noopener noreferrer">Dataverse Accelerator</a>: allows you to create low-code plug-ins, but it's currently being deprioritized in favor of functions. Beta version.

## API request {#api-request}
* You can directly fetch data from Dataverse in your browser using this syntax: `https://organisationName.crm4.dynamics.com/api/data/v9.2/entityPluralName?$select=field1,field2&$filter=field1 eq xxx&$orderby=field1 asc`
* Use `https://organisationName.crm4.dynamics.com/api/data/v9.2/EntityDefinitions?$select=LogicalName,EntitySetName` to find the entityPluralName of an entity.
