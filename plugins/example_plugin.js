function _example_plugin_on_request(data){
	console.log("[EXAMPLE_PLUGIN] On Request:", data)
}

function _example_plugin_on_profile_switch(data){
	console.log("[EXAMPLE_PLUGIN] On Profile Switch:", data)
}

function _example_plugin_on_profile_create(data){
	console.log("[EXAMPLE_PLUGIN] On Profile Create:", data)
}

function _example_plugin_on_profile_update(data){
	console.log("[EXAMPLE_PLUGIN] On Profile Update:", data)
}

function _example_plugin_on_profile_delete(data){
	console.log("[EXAMPLE_PLUGIN] On Profile Delete:", data)
}

function _example_plugin_on_request_create(data){
	console.log("[EXAMPLE_PLUGIN] On Request Create:", data)
}

function _example_plugin_on_request_update(data){
	console.log("[EXAMPLE_PLUGIN] On Request Update:", data)
}

function _example_plugin_on_request_delete(data){
	console.log("[EXAMPLE_PLUGIN] On Request Delete:", data)
}

// the variable must follow the pattern app_plugin_<file_name_without_prefix>
var app_plugin_example_plugin = {
	name: 'Example Plugin',
	description: 'This is an example plugin',

	// events
	event_on_request: _example_plugin_on_request,
	event_on_profile_switch: _example_plugin_on_profile_switch,
	event_on_profile_create: _example_plugin_on_profile_create,
	event_on_profile_update: _example_plugin_on_profile_update,
	event_on_profile_delete: _example_plugin_on_profile_delete,
	event_on_request_create: _example_plugin_on_request_create,
	event_on_request_update: _example_plugin_on_request_update,
	event_on_request_delete: _example_plugin_on_request_delete
};

/* Json Structure
{
	name: displayed name on dialog
	description: description that will be displayed at dialog item info
}
*/
