// Entry point of the editor island.
//
// The module is not loaded by the page. The inline status script imports it the
// moment the visitor asks to edit, so a read-only visit downloads no editor
// code at all; once loaded, it is cached forever because its URL carries the
// content hash. Nothing is mounted until then either: the component tree, its
// state and its listeners only exist while the drawer is open.
import { mount, unmount } from 'svelte';
import Editor from './Editor.svelte';

let app = null;
let host = null;

export function openEditor() {
	if (app) return;
	host = document.getElementById('tessera-editor');
	if (!host) return;
	host.hidden = false;
	app = mount(Editor, {
		target: host,
		props: { onclose: closeEditor }
	});
}

export function closeEditor() {
	if (!app) return;
	unmount(app);
	app = null;
	if (!host) return;
	host.hidden = true;
	host.replaceChildren();
}

// Alt+E from anywhere once the module is loaded, and Escape to leave.
window.addEventListener('keydown', (event) => {
	if (event.key === 'Escape' && app) closeEditor();
});
