---
title: Power BI
keywords: power bi, dataverse, dax, power query
summary: Power BI is a Microsoft tool that allows users to visualize data, create interactive reports, and share insights across an organization. It connects to various data sources, enabling real-time data analysis.
permalink: power-bi.html
group: power-bi
redirect_from:
  - /mydoc_powerbi.html
---

## Documentation {#documentation}
* <a href="https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards" target="_blank" rel="noopener noreferrer">Share Power BI reports with coworkers</a>
* <a href="https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-per-user-faq" target="_blank" rel="noopener noreferrer">Premium license</a>

## Model best practices {#model-best-practices}
* Organize data by creating a `_rawDatas` folder to store all implicit measures
* Disable Time Intelligence in `File > Options and settings > Options > Enable Time Intelligence`
* Replace implicit measures automatically created by Power BI with explicit DAX measures `explicitMeasure = SUM('Table'[implicitMeasure])` for better clarity and control

{% include image.html file="powerbi_rawdatas.png" max-width="65%" %}

* Place the * side of relationships at the bottom of your model to see how filters propagate. Filters only flow in the direction of the relationship arrows.

{% include image.html file="powerbi_tables_layout.png" max-width="55%" %}

* Create a date table:

```text
CALENDAR = ADDCOLUMNS(
    CALENDARAUTO(),
    "Year", FORMAT([Date], "YYYY"),
    "Year Rank", RANKX(CALENDARAUTO(), YEAR([Date]), , ASC, Dense),
    "Year Week", YEAR([Date]) & " – " & FORMAT(WEEKNUM([Date], 2), "00"),
    "Week Rank", RANKX(CALENDARAUTO(), YEAR([Date]) & " – " & FORMAT(WEEKNUM([Date], 2), "00"), , ASC, Dense),
    "Year Month", FORMAT([Date], "YYYY-MM"),
    "Month Rank", RANKX(CALENDARAUTO(), FORMAT([Date], "YYYY-MM"), , ASC, Dense),
    "Year Quarter", FORMAT([Date], "YYYY") & "-Q" & FORMAT(QUARTER([Date]), "0"),
    "Quarter Rank", RANKX(CALENDARAUTO(), FORMAT([Date], "YYYY") & "-Q" & FORMAT(QUARTER([Date]), "0"), , ASC, Dense)
)
```

## Dataverse connection {#dataverse-connection}

### Dataverse connector
If you encounter the error `The type of the current preview value is too complex to display` when loading a Dataverse table into Power BI, it usually means Power Query is trying to display complex objects such as nested records or navigation properties. To avoid this, you can simplify the query:
```text
= let Source = CommonDataService.Database("organisationName.crm4.dynamics.com"),
SelectedTable = Source{[Schema="dbo", Item="tableName"]}[Data],
SelectedColumns = Table.SelectColumns(SelectedTable, {"column1","column2", "column3"})
in SelectedColumns
```
or use the following one, which should load data faster:
```text
= OData.Feed("xxxxx.api.crm4.dynamics.com/api/data/v9.1/opportunities?"
& "$filter=statecode eq 1 or actualclosedate eq null", null, [Implementation="2.0"])
```
or this query for a many-to-many relationship:
```text
= let Source = CommonDataService.Database("organisationName.crm4.dynamics.com"),
JunctionTable = Source{[Schema="dbo", Item="relationshipTableName"]}[Data]
in JunctionTable
```

### Retrieve option set picklists
Option sets are not stored in any standard Dataverse table. To retrieve them, use the Web connector with the following query:
```text
= let Source = Json.Document(Web.Contents("https://organisationName.api.crm4.dynamics.com/api/data/v9.0/GlobalOptionSetDefinitions")),
TableBase = Table.FromRecords({Source}),
ExpandValue=Table.ExpandListColumn(TableBase,"value"),
ExpandFields=Table.ExpandRecordColumn(ExpandValue,"value",{"Name","Description","DisplayName","IsCustomizable","Options"}),
ExpandDescription=Table.ExpandRecordColumn(ExpandFields,"Description",{"UserLocalizedLabel"},{"Description.UserLocalizedLabel"}),
ExpandDisplayName=Table.ExpandRecordColumn(ExpandDescription,"DisplayName",{"UserLocalizedLabel"},{"DisplayName.UserLocalizedLabel"}),
ExpandIsCustomizable=Table.ExpandRecordColumn(ExpandDisplayName,"IsCustomizable",{"Value"}), ExpandOptions=Table.ExpandListColumn(ExpandIsCustomizable,"Options"),
ExpandOptionsLabel=Table.ExpandRecordColumn(ExpandOptions,"Options",{"Label","Value"},{"Label", "Options.Value"}),
ExpandOptionsUserLabel=Table.ExpandRecordColumn(ExpandOptionsLabel,"Label",{"UserLocalizedLabel"},{"Options.Label.UserLocalizedLabel"}),
ExpandLabel=Table.ExpandRecordColumn(ExpandOptionsUserLabel,"Options.Label.UserLocalizedLabel",{"Label"},{"Options.Label.UserLocalizedLabel.Label"}),
FinalTable=Table.RemoveColumns(ExpandLabel,{"Description.UserLocalizedLabel","DisplayName.UserLocalizedLabel","@odata.context","Value"})
in FinalTable
```

## User interface {#user-interface}
* You can design layouts in PowerPoint, export them as PNG images and use them as background images in Power BI
* You can change the theme colors to match the company's branding
* You can create buttons to navigate between pages in the report
