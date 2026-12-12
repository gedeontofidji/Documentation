---
title: Plugins & C#
keywords: c#, csharp, plugin, custom api, visual studio, early bound
permalink: model-driven-plugins.html
group: model-driven
---

## Documentation {#documentation}
* <a href="https://github.com/gedeontofidji/Tbs/blob/main/BOOST/Cve.Xrm/Shared/Cve.Xrm.Service/ContratBiogazService.cs" target="_blank" rel="noopener noreferrer">Send an HTTP request</a>
* <a href="https://learn.microsoft.com/en-us/visualstudio/get-started/csharp/tutorial-debugger?view=visualstudio" target="_blank" rel="noopener noreferrer">Debug C# in Visual Studio</a>

## Create a custom API {#custom-api}
* <a href="https://github.com/gedeontofidji/Tbs/blob/main/BOOST/Cve.Xrm/System/Cve.Xrm.Plugins/CustomApi/CreateDocumentTomorro.cs" target="_blank" rel="noopener noreferrer">Custom API code</a>

{% include image.html file="customapi.png" max-width="30%" %}
{% include image.html file="customapi_inputparameter.png" max-width="30%" %}
{% include image.html file="customapi_outputparameter.png" max-width="30%" %}

## Create a new plugin assembly from scratch {#new-plugin-assembly}
1. <a href="https://github.com/gedeontofidji/PowerShell/tree/main/CreateDynamicsPlugin" target="_blank" rel="noopener noreferrer">Download the repository locally</a>.
2. In the Main.ps1 script, set the `basePath` variable to the location where you want to create the solution.
3. In PowerShell, go to the folder where Main.ps1 is located, and run it.
4. Edit Cor.Xrm.Plugins.csproj to add `<PropertyGroup><PostBuildEvent>.....</PostBuildEvent></PropertyGroup>` with the right editorName.
5. Add:
   * the <a href="https://github.com/gedeontofidji/ClassLibrary_NetFramework/tree/main/CORE/Cor.Xrm/System/Cor.Xrm.Plugins/AppCode" target="_blank" rel="noopener noreferrer">AppCode folder</a> in the Plugins project
   * the <a href="https://github.com/gedeontofidji/ClassLibrary_NetFramework/tree/main/CORE/Cor.Xrm/Shared/Cor.Xrm.Utilities/Extensions" target="_blank" rel="noopener noreferrer">Extensions folder</a>, <a href="https://github.com/gedeontofidji/ClassLibrary_NetFramework/blob/main/CORE/Cor.Xrm/Shared/Cor.Xrm.Utilities/SerializerHelper.cs" target="_blank" rel="noopener noreferrer">SerializerHelper.cs</a>, <a href="https://github.com/gedeontofidji/ClassLibrary_NetFramework/blob/main/CORE/Cor.Xrm/Shared/Cor.Xrm.Utilities/HttpHelper.cs" target="_blank" rel="noopener noreferrer">HttpHelper.cs</a> and <a href="https://github.com/gedeontofidji/ClassLibrary_NetFramework/blob/main/CORE/Cor.Xrm/Shared/Cor.Xrm.Utilities/SharingHelper.cs" target="_blank" rel="noopener noreferrer">SharingHelper.cs</a> in the Utilities project
   * the <a href="https://github.com/gedeontofidji/ClassLibrary_NetFramework/tree/main/CORE/Cor.Xrm/Shared/Cor.Xrm.Service/Base" target="_blank" rel="noopener noreferrer">Base folder</a> in the Service project
   * <a href="https://github.com/gedeontofidji/ClassLibrary_NetFramework/blob/main/CORE/Cor.Xrm/DLaB.EarlyBoundGenerator.DefaultSettings.xml" target="_blank" rel="noopener noreferrer">EarlyBoundGenerator.DefaultSettings.xml</a> in Cor.Xrm, and edit it with the editorName
6. In Visual Studio:
   * Replace `Cor` everywhere by the editorName
   * Add to the Plugins project the reference to the Service and Utilities projects
   * Install the `ILMerge` NuGet package in the Plugins project
   * Install the `Microsoft.CrmSdk.CoreAssemblies` NuGet package in the Service, Utilities and Plugins projects
   * Install the `MscrmTools.FluentQueryExpressions` NuGet package in the Service and Plugins projects
   * Right click on the solution > Add new project > Search for `C# shared project` and create `Cor.Xrm.EntityWrappers` in the Shared folder
   * Right click on the plugin project > Properties > Signing and sign the assembly with the `Cor.Xrm.snk` file, to be able to register it in XrmToolBox
7. Use Early Bound Generator to generate the classes. Copy the settings from another environment.
8. Update the `AssemblyInfo.cs` file in the Plugins project.

{% include note.html content="PowerShell may not run the script because of the execution policy. In that case, create each script file manually by copying its content." %}

## Coding process {#coding-process}
{% include warning.html content="The logic must be implemented in the service (e.g. CodeNasService), not in the class (e.g. CodeNas)." %}

Pull the code stored on Git > Add your code and save it > Build the solution to generate the DLL in the solution folder > Open Plugin Registration in XrmToolBox to update the plugin with the generated DLL > Test > Enter the commit message, then push the changes to Git.

{% include image.html file="visualstudio_pull.png" max-width="30%" %}
{% include image.html file="visualstudio_push.png" max-width="30%" %}

### ⌘ Keyboard shortcuts (Visual Studio)
* `Ctrl+Shift+B`: Build the solution
* `Ctrl+Space`: Autocompletion

## Enable or disable a service method {#enable-service-method}
`IsFeatureEnabled(nameof(OpportunityService.service))` is defined in the XrmToolBox step.

{% include image.html file="powerapps_cs.png" max-width="50%" %}

```csharp
if (intrant.cve_CreatedFromOutlook == true)
{
    var currentBpf = new Query<cve_bpfintrantaval>()
        .Select(true)
        .WhereEqual(l => l.bpf_cve_intranetavalid, intrant.Id)
        .GetFirstOrDefault(UserService);

    currentBpf.ActiveStageId.Id = new Guid("38648cd2-fc14-4eff-a1d5-51182e4a0c42"); // Id de la phase 2
    currentBpf.TraversedPath = "002e7ec5-16fd-4f39-b9a0-fc1ea2524c6e,38648cd2-fc14-4eff-a1d5-51182e4a0c42"; // Transition de la phase 1 à 2
    UserService.Update(currentBpf);
}
TraceMethodEnd();
```
