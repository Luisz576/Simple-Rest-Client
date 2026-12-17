function _example_plugin_on_request(data){
	console.log("[EXAMPLE_PLUGIN] On Request:", data)
}

// the variable must follow the pattern app_plugin_<file_name_without_prefix>
var app_plugin_example_plugin = {
	name: 'Example Plugin',
	description: 'This is an example plugin',

	// events
	event_on_request: _example_plugin_on_request
};

/* Json Structure
{
	name: displayed name on dialog
	description: description that will be displayed at dialog item info
}
*/