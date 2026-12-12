---
title: ALM & deployment
keywords: alm, solution, patch, versioning, pipeline, pac, cli
permalink: alm-deployment.html
group: platform
---

## Solution patches {#solution-patches}
A patch lets you export only selected components of a solution for minor updates. It gives you tighter control through segmentation, without exporting entire entities.

Version format: `MAJOR.MINOR.BUILD.REVISION`
* Create a solution patch (*cloner un correctif*) and **only increment the revision number** to include the elements you want to update.
* **The revision number must increase for each patch.**
* **Increment the build number when redeploying the parent solution.**

{% include warning.html content="Never use *Clone a solution*." %}

Follow this versioning structure:
```text
Parent : 1.1.0.0
    Clone patch 1 : 1.1.0.1 → Deploy to PROD
    Delete patch 1
    Clone patch 2 : 1.1.0.2 → Deploy to PROD
    Delete patch 2

    Deploy parent to PROD : 1.1.1.0
```

## Pipelines {#pipelines}
* <a href="https://learn.microsoft.com/en-us/power-platform/alm/custom-host-pipelines" target="_blank" rel="noopener noreferrer">Create a pipeline to deploy solutions</a>

## Power Platform CLI {#power-platform-cli}
Microsoft Power Platform CLI allows you to perform various operations within Microsoft Power Platform (<a href="https://learn.microsoft.com/fr-fr/power-platform/developer/cli/introduction?tabs=windows#install-power-platform-cli-for-windows" target="_blank" rel="noopener noreferrer">How to install PAC</a>).
