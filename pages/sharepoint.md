---
title: SharePoint
keywords: sharepoint, rest api, content type, list, library
permalink: sharepoint.html
group: sharepoint
reading_topic: SharePoint
redirect_from:
  - /mydoc_sharepoint_general.html
---

## General {#general}

### Useful links
* <a href="https://go.microsoft.com/fwlink/?linkid=2185220" target="_blank" rel="noopener noreferrer">Admin Center</a>

### Change the interface language
1. Select your name or profile on a SharePoint site
2. Select My profile Office => Update profile
3. Select the link “here”
4. Modify the language in the section “Language and region”

## REST API {#rest-api}

### 📚 Documentation
* <a href="https://learn.microsoft.com/en-us/sharepoint/dev/sp-add-ins/working-with-lists-and-list-items-with-rest" target="_blank" rel="noopener noreferrer">REST API</a>
* <a href="https://drive.google.com/drive/folders/1rzV9-vC5jok874T-iiUlb0Jvdds2Nv4m" target="_blank" rel="noopener noreferrer">Conceptual Schema Definition Language</a>

### Find every existing action
Not all methods are documented. Here is how to find every existing action:
1. Go to `https://{site_url}/_api/$metadata` to view the complete XML data structure
2. Search for an object, for example `<EntityType Name="Web"`. Inside, you will find its properties and relations to other objects through `<NavigationProperty>`
3. For example, the `Web` object is linked to `List`. You can find the details of that connected object by searching for `<EntityType Name="List"`
4. Combining these links gives you your API path, such as `_api/web/lists`
5. The `<Key>` property specifies the exact identifier required to target a specific object
6. You can then select only the properties you want by appending `?$select=Name` to your request

To perform actions on objects, search for `<FunctionImport>` tags. For example, `<FunctionImport Name="Publish` shows that it applies to a File object and has one parameter. The query will look like:
* URL: `_api/web/lists(guid'...')/items(42)/File/Publish`
* Body: `{"comment": "Your comment here"}`

```xml
<FunctionImport Name="Publish" IsBindable="true">
<Parameter Name="this" Type="SP.File"/>
<Parameter Name="comment" Type="Edm.String"/>
</FunctionImport>
```

### URL requests
* `https://{tenant}.sharepoint.com/sites/{site}/_layouts/15/mngsiteadmin.aspx` to view site admins. Only visible by site collection admins.

### Update metadata with the context user
{% include image.html file="sharepoint_validateUpdateListItem.png" max-width="60%" %}

### Field technical names
* Name with extension: `FileLeafRef`
* Extension: `File_x0020_Type`

## Content types {#content-types}

### 💡 Tips
* When you update a content type template with the same name, run a script to clean the Office data cache on users' computers. It will avoid warning messages.

## Lists & libraries {#lists-and-libraries}

### 📚 Documentation
* <a href="https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/view-formatting" target="_blank" rel="noopener noreferrer">View formatting</a>
* <a href="https://support.microsoft.com/fr-fr/office/exemples-de-formules-courantes-dans-des-listes-d81f5f21-2b4e-45ce-b170-bf7ebf6988b3" target="_blank" rel="noopener noreferrer">Formula columns</a>
* <a href="https://support.microsoft.com/fr-fr/office/modifier-les-autorisations-sur-un-sous-dossier-5427bd7c-f20a-4f75-8cf2-5359dd45a1a6" target="_blank" rel="noopener noreferrer">Breaking the inheritance of permissions on a folder</a>
