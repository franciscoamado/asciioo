// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';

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
}

// This method is called when your extension is deactivated
export function deactivate() {}

