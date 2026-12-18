# Simple REST Client

A lightweight REST client application built with vanilla web technologies (HTML, CSS, JavaScript). Provides a simple interface for making HTTP requests directly from your browser.

## Usage

You can open directly `index.html` file. You will be able to use everything except by plugins.

If you want to run plugins locally, you will probably need to run it on a server, so you can run `run.bat` file that will create and serve it.

## Keyboard Shortcuts

- `Ctrl+Enter` - Send request
- `Ctrl+B` - Toggle drawer
- `Escape` - Close drawer/dialogs

## How to extend?

If you don't want to change so much the code, you can create a plugin

* Plugins:
  
   Create a new file (follow `example_plugin.js` as example) in plugins folder (just numbers and letters) and register it in `manifest.json`

## Overview

![Application](screenshorts/index.png)

![Environment Variables](screenshorts/environment-variables.png)

![Requests](screenshorts/requests.png)

![Profiles](screenshorts/profiles.png)

![Plugins](screenshorts/plugins.png)