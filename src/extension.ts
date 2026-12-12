// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

export function escapedJsonToJson(input: string): string {
	const escapedJson = JSON.parse(input);
	if (typeof escapedJson !== 'string') {
		throw new Error('Expected escaped JSON to be a JSON string');
	}

	// Validate the payload, then keep the original text to avoid rounding numbers.
	JSON.parse(escapedJson);
	return escapedJson;
}

export function jsonToEscapedJson(input: string): string {
	JSON.parse(input);
	return JSON.stringify(input);
}

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
	console.log('Extension "asciioo" is now active!');

	let hexToAsciiCommand = vscode.commands.registerCommand('asciioo.hexToAscii', () => {
		const editor = vscode.window.activeTextEditor;
		if (editor) {
			const document = editor.document;
			const selection = editor.selection;
			const selectedText = document.getText(selection).replace(/\s/g, ''); // Remove spaces
			let ascii = '';
			for (let i = 0; i < selectedText.length; i += 2) {
				let hex = selectedText.substring(i, i + 2);
				let charCode = parseInt(hex, 16);
				ascii += String.fromCharCode(charCode);
			}
			editor.edit(editBuilder => {
				editBuilder.replace(selection, ascii);
			});
		}
	});
	context.subscriptions.push(hexToAsciiCommand);

	let asciiToHexCommand = vscode.commands.registerCommand('asciioo.asciiToHex', () => {
		const editor = vscode.window.activeTextEditor;
		if (editor) {
			const document = editor.document;
			const selection = editor.selection;
			const selectedText = document.getText(selection);
			let hex = '';
			for (let i = 0; i < selectedText.length; i++) {
				hex += selectedText.charCodeAt(i).toString(16).padStart(2, '0');
			}
			editor.edit(editBuilder => {
				editBuilder.replace(selection, hex);
			});
		}
	});
	context.subscriptions.push(asciiToHexCommand);

	const escapedJsonToJsonCommand = vscode.commands.registerCommand('asciioo.escapedJsonToJson', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			return;
		}

		const selection = editor.selection;
		const range = selection.isEmpty
			? new vscode.Range(0, 0, editor.document.lineCount, 0)
			: selection;
		const selectedText = editor.document.getText(range);

		try {
			const json = escapedJsonToJson(selectedText);
			return editor.edit(editBuilder => {
				editBuilder.replace(range, json);
			});
		} catch {
			vscode.window.showErrorMessage('The selected text is not valid escaped JSON.');
		}
	});
	context.subscriptions.push(escapedJsonToJsonCommand);

	const jsonToEscapedJsonCommand = vscode.commands.registerCommand('asciioo.jsonToEscapedJson', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) {
			return;
		}

		const selection = editor.selection;
		const range = selection.isEmpty
			? new vscode.Range(0, 0, editor.document.lineCount, 0)
			: selection;
		const selectedText = editor.document.getText(range);

		try {
			const escapedJson = jsonToEscapedJson(selectedText);
			return editor.edit(editBuilder => {
				editBuilder.replace(range, escapedJson);
			});
		} catch {
			vscode.window.showErrorMessage('The selected text is not valid JSON.');
		}
	});
	context.subscriptions.push(jsonToEscapedJsonCommand);
}

// This method is called when your extension is deactivated
export function deactivate() {}
