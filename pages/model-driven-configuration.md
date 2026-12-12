---
title: Configuration
keywords: power apps, model-driven apps, outlook, power fx, pcf, sharepoint, power bi
summary: "Power Apps is a Microsoft tool that allows users to build custom applications, simplify business processes, and enhance productivity across an organization. It connects to various data sources, enabling real-time data interaction and app development without extensive coding."
permalink: model-driven-configuration.html
group: model-driven
reading_topic: Model-driven apps
redirect_from:
  - /mydoc_powerapps.html
---

## Documentation {#documentation}
* <a href="https://learn.microsoft.com/en-us/power-apps/maker/data-platform/column-visualizations-grids" target="_blank" rel="noopener noreferrer">Custom column visualizations for grids</a>
* <a href="https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-restricted-entities" target="_blank" rel="noopener noreferrer">Restricted tables requiring Dynamics 365 licenses</a>
* <a href="https://learn.microsoft.com/en-us/power-apps/user/ai-in-apps" target="_blank" rel="noopener noreferrer">AI features overview</a>
* <a href="https://learn.microsoft.com/en-us/power-apps/maker/plan-designer/plan-designer" target="_blank" rel="noopener noreferrer">Overview of Plan Designer</a>  
It helps to create a plan for your existing solution or a new one using Copilot. It generates a detailed document that describes your solution. The plan covers the business problem, user requirements like user roles and stories, the data model, and technologies like apps. This feature saves time when you're trying to understand a solution's content and helps makers improve an existing solution.

## How to {#how-to}

### ⚙️ Make a view editable
In the environment:
1. Go to Settings > Customize > Customize the system
2. Select the entity you want to enable the editable grid feature
3. Select the Controls tab > Add Control
4. Choose Editable Grid
5. Make sure the radio button under Web is selected, then publish your customizations

{% include image.html file="editableview1.png" max-width="50%" %}
{% include image.html file="editableview2.png" max-width="80%" %}

### ⚙️ Map fields between lead and opportunity
1. Go to Settings > Customize > Customize the system
2. Select the entity lead
3. Open the relationship `opportunity_originating_lead` and edit the mapping

## Dynamics 365 App for Outlook {#outlook}
Plugin that connects Outlook with Power Apps, allowing users to track emails or appointments, access or create records directly from Outlook.
<a href="https://learn.microsoft.com/en-us/dynamics365/outlook-addin/user-guide/set-option-automatically-track-incoming-outlook-email" target="_blank" rel="noopener noreferrer">Documentation + Automatically track sent folder items</a>

1. To enable integration of a table with Outlook, make sure the table is included in the 'Dynamics 365 App for Outlook' application.
2. To install the plugin on a user's mailbox, go to `application > Advanced setting > Email configuration > Mailboxes` and follow the steps:

{% include image.html file="powerapps_outlookconfiguration.png" max-width="50%" %}

### ❗ Common issues
* When you connect the plugin to a new environment, it may take some time before it appears in the user's mailbox. It can take up to 24 hours for the settings to take effect.

## Power BI {#power-bi}

### Embed a Power BI report on the dashboard
<a href="https://learn.microsoft.com/en-us/power-apps/user/add-powerbi-dashboards" target="_blank" rel="noopener noreferrer">Power BI dashboard</a>

### Embed a Power BI report in a form
#### Method 1: Built-in Power BI control
<a href="https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/embed-powerbi-report-in-system-form" target="_blank" rel="noopener noreferrer">Power BI form</a>

#### Method 2: HTML WebResource with custom framework

## Power Fx {#power-fx}
* <a href="https://learn.microsoft.com/en-us/power-platform/power-fx/formula-reference-model-driven-apps" target="_blank" rel="noopener noreferrer">Formula reference</a>
* Use `&` to concatenate strings

### Switch
```text
Switch(
Value(field);
917140001;"text1";
917140002;"text2";
917140003;"text3";""
)
```

## PCF {#pcf}
* <a href="https://github.com/LucasHahne/PCF-MDA-Background-Control?tab=readme-ov-file" target="_blank" rel="noopener noreferrer">Background control</a>

## SharePoint integration {#sharepoint}
* <a href="https://www.youtube.com/watch?v=KVnfWsO1Fhs" target="_blank" rel="noopener noreferrer">Create dynamic Word documents</a>

### ❗ Common issues
* If the SharePoint folder location is based on a parent entity, verify that the “Based on entity” option is not selected in both the new UI and the classic UI.

## Browser extensions {#extensions}
* Level up for Dynamics 365/Power Apps
* Power-Toolkit for Power Apps
