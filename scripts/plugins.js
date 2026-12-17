// Plugin system for Simple REST Client (open source)
//
// Each plugin is a .js file inside the plugins/ folder. The file name must
// contain only letters, numbers and underscores (e.g. my_plugin.js). Every
// plugin file must declare a global variable named:
//     var app_plugin_<file_name> = ...
// (e.g. var app_plugin_my_plugin = { name: 'My Plugin', ... })
//
// The browser cannot list directory contents, so the manifest at
// plugins/manifest.json (an array of plugin names, without the .js suffix)
// is used to know which .js files to load.
//
// Plugins are loaded at page load; on failure (fetch/eval/declaration error)
// the plugin is marked as failed so the dialog can show it.

const pluginsBtn = document.getElementById('pluginsBtn');
const pluginsBtnWrap = document.getElementById('pluginsBtnWrap');
const pluginsDialogOverlay = document.getElementById('pluginsDialogOverlay');
const pluginsDialogClose = document.getElementById('pluginsDialogClose');
const pluginsList = document.getElementById('pluginsList');

const PLUGIN_NAME_REGEX = /^[a-zA-Z0-9_]+$/;

let plugins = [];

async function loadPluginManifest() {
    const res = await fetch('./plugins/manifest.json');
    if (!res.ok) throw new Error('Failed to load manifest.json (HTTP ' + res.status + ')');
    const data = await res.json();
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.plugins)) return data.plugins;
    throw new Error('manifest.json has an unexpected format');
}

async function loadPlugin(name) {
    if (!PLUGIN_NAME_REGEX.test(name)) {
        return { name, ok: false, error: 'Name contains invalid characters (letters, numbers and underscore only)' };
    }

    const variableName = `app_plugin_${name}`;

    // Remove any previously loaded binding so a failure is not hidden
    try { delete window[variableName]; } catch (e) { /* ignore */ }

    try {
        const res = await fetch(`./plugins/${name}.js`);
        if (!res.ok) return { name, ok: false, error: `Failed to load file (HTTP ${res.status})` };
        const source = await res.text();

        try {
            // Indirect eval binds `var` in the global scope (window[variableName])
            (0, eval)(source);
        } catch (e) {
            return { name, ok: false, error: 'Runtime error: ' + e.message };
        }

        const plugin = window[variableName];
        if (!plugin) {
            return { name, ok: false, error: `Plugin did not declare ${variableName}` };
        }
        return { name, ok: true, plugin };
    } catch (e) {
        return { name, ok: false, error: e.message };
    }
}

function disablePluginsButton() {
    if (!pluginsBtn) return;
    pluginsBtn.disabled = true;
    pluginsBtn.classList.add('plugins-btn-disabled');
    if (pluginsBtnWrap) {
        pluginsBtnWrap.setAttribute('data-tooltip', "Plugins are disabled since couldn't load manifest.json");
        pluginsBtnWrap.classList.add('plugins-btn-wrap-disabled');
    }
    pluginsBtn.setAttribute('aria-disabled', 'true');
}

async function loadPlugins() {
    let names;
    try {
        names = await loadPluginManifest();
    } catch (e) {
        console.error('Failed to load plugins manifest:', e);
        disablePluginsButton();
        plugins = [];
        return plugins;
    }
    const results = [];
    for (const name of names) {
        const result = await loadPlugin(name);
        results.push(result);
    }
    plugins = results;
    return plugins;
}

function renderPlugins() {
    if (!pluginsList) return;
    pluginsList.innerHTML = '';

    if (plugins.length === 0) {
        pluginsList.innerHTML = '<p class="plugins-empty">No plugins found. Add .js files in the plugins/ folder and register them in plugins/manifest.json.</p>';
        return;
    }

    plugins.forEach(plugin => {
        const item = document.createElement('div');
        item.className = `plugin-item ${plugin.ok ? 'success' : 'failure'}`;

        const plugSvg = plugin.ok
            ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 2v4M15 2v4"></path>
                  <path d="M4 6h16v4a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"></path>
                  <path d="M12 17v5"></path>
               </svg>`
            : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 2v4M15 2v4"></path>
                  <path d="M4 6h16v4a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7z"></path>
                  <path d="M12 17v5"></path>
                  <path d="M8 10l8 8M16 10l-8 8" stroke-width="2.5"></path>
               </svg>`;

        item.innerHTML = `
            <div class="plugin-status">${plugSvg}</div>
            <div class="plugin-info">
                <span class="plugin-name">${escapeHtml(plugin.ok && plugin.plugin && plugin.plugin.name ? plugin.plugin.name : plugin.name)}</span>
                <span class="plugin-message">${plugin.ok ? escapeHtml(plugin.plugin.description || 'Loaded successfully') : escapeHtml(plugin.error || 'Failed')}</span>
            </div>
        `;
        pluginsList.appendChild(item);
    });
}

pluginsBtn.addEventListener('click', () => {
    if (pluginsBtn.disabled) return;
    loadPlugins().then(() => {
        renderPlugins();
        pluginsDialogOverlay.classList.add('active');
    });
});

pluginsDialogClose.addEventListener('click', () => {
    pluginsDialogOverlay.classList.remove('active');
});

pluginsDialogOverlay.addEventListener('click', (e) => {
    if (e.target === pluginsDialogOverlay) {
        pluginsDialogOverlay.classList.remove('active');
    }
});


// Dispatch an event to all loaded plugins that declare a handler for it.
// data is passed directly to the handler. Handler failures are isolated
// so one plugin cannot affect the rest.
function plugins_notify_event(event, data) {
    const handlerField = `event_on_${event}`;
    for (const entry of plugins) {
        if (!entry || !entry.ok || !entry.plugin) continue;
        const handler = entry.plugin[handlerField];
        if (typeof handler === 'function') {
            try {
                handler(data);
            } catch (e) {
                console.error(`Plugin "${entry.name}" handler ${handlerField} failed:`, e);
            }
        }
    }
}

// Load plugins when the page loads
loadPlugins();
