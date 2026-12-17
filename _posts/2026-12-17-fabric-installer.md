---
layout: post
title: A new look for the Fabric Installer
ref: fabric-installer
---
We've redesigned the Fabric Installer for version 2.0 and added a simple mod manager.

Fabric Installer 2.0 is currently in beta. Click "Show beta versions" on the [download page](/use/installer/) to select the latest beta. Please [report any issues on GitHub](https://github.com/FabricMC/fabric-installer/issues).

![The redesigned Fabric Installer in light mode](/assets/installer/install-light.png)

The process of installing Fabric hasn't changed. Select the version of Minecraft you want to play, click "Install" and select Fabric in the Minecraft Launcher.

The installer now supports light and dark mode, with both themes based on the colours of the Fabric website.

![The Install screen in dark mode](/assets/installer/install-dark.png)

## Mods manager

The new Mods tab lists the mods installed for each Fabric instance in the Minecraft Launcher, along with their versions. The mod manager does not download mods from distribution platforms such as Modrinth or CurseForge.

Select an instance and click "Add mods…" to add mods you've downloaded. The installer uses the mods folder for that instance, even if you've changed its game directory. You can also remove mods or open the folder directly.

![The Mods tab showing AppleSkin, Fabric API and a warning for the NeoForge version of Lithium](/assets/installer/mods.png)

The installer highlights files that aren't Fabric mods. In the example above, the NeoForge version of Lithium is highlighted as it won't be loaded by Fabric.

## Server installation

For many years, we've recommended using the [online server launcher](/use/server/) for most Fabric servers. You can use the launcher without running the installer first.

We've moved the legacy server installer to the Help tab. We only recommend using it for versions of Fabric Loader older than 0.12.0, which the online launcher doesn't support.

## Technical changes

### General

- The redesigned installer has a sidebar and new light and dark themes.
- The Mods tab lets you add and remove mods for each launcher instance and highlights files that aren't Fabric mods.
- The Help tab links to the online server launcher, the legacy server installer, the Fabric documentation and our Discord.
- The installer now shows success and error messages in the main window.

### Java and theme support

- We recommend Java 25 for running the installer (`.jar`), although Java 8 is still supported.
- On Windows and macOS, the installer follows your system's light or dark mode setting when you run it with Java 25 or later.
- On Linux, the installer currently uses light mode. We may add support for dark mode on Linux in the future.

### Windows

We've refactored much of the native code that launches the installer on Windows. It now uses C++23 and is built with the Microsoft C++ compiler from Visual Studio 2026.

- The Windows executable (`.exe`) now requires **64-bit Windows 10 or later** on x64 or **Windows 11 or later** on ARM64.
    - On older versions of Windows, you can still run the universal installer (`.jar`) with Java.
- The `.exe` now downloads Java 25 if needed.
- The installer now warns you if you use "Run as administrator". It doesn't need administrator privileges.
