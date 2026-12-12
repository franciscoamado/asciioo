import * as assert from 'assert';

// You can import and use all API from the 'vscode' module
// as well as import your extension to test it
import * as vscode from 'vscode';
import { escapedJsonToJson, jsonToEscapedJson } from '../extension';

suite('Extension Test Suite', () => {
	vscode.window.showInformationMessage('Start all tests.');

	test('Sample test', () => {
		assert.strictEqual(-1, [1, 2, 3].indexOf(5));
		assert.strictEqual(-1, [1, 2, 3].indexOf(0));
	});

	test('Converts escaped JSON to normal JSON', () => {
		const escapedJson = '"{\\"name\\":\\"asciioo\\",\\"items\\":[1,2]}"';

		assert.strictEqual(escapedJsonToJson(escapedJson), '{"name":"asciioo","items":[1,2]}');
	});

	test('Rejects JSON that is not an escaped JSON string', () => {
		assert.throws(() => escapedJsonToJson('{"name":"asciioo"}'), /Expected escaped JSON/);
		assert.throws(() => escapedJsonToJson('not json'));
	});

	test('Converts normal JSON to escaped JSON', () => {
		assert.strictEqual(jsonToEscapedJson('{"name":"asciioo","items":[1,2]}'), '"{\\"name\\":\\"asciioo\\",\\"items\\":[1,2]}"');
	});

	test('Preserves the original JSON text in both directions', () => {
		const json = '{\n  "id": 9007199254740993,\n  "scale": 1.00,\n  "label": "a\\n\\"b\\""\n}';
		const escaped = JSON.stringify(json);

		assert.strictEqual(jsonToEscapedJson(json), escaped);
		assert.strictEqual(escapedJsonToJson(escaped), json);
	});

	test('Rejects an escaped string with invalid inner JSON', () => {
		assert.throws(() => escapedJsonToJson(JSON.stringify('{"id":}')), SyntaxError);
	});

	test('Preserves large IDs when transforming the whole editor', async () => {
		const json = '{"id":9007199254740993}';
		const document = await vscode.workspace.openTextDocument({ content: json, language: 'json' });
		const editor = await vscode.window.showTextDocument(document);
		editor.selection = new vscode.Selection(0, 0, 0, 0);

		await vscode.commands.executeCommand('asciioo.jsonToEscapedJson');
		assert.strictEqual(document.getText(), JSON.stringify(json));

		editor.selection = new vscode.Selection(0, 0, 0, 0);
		await vscode.commands.executeCommand('asciioo.escapedJsonToJson');
		assert.strictEqual(document.getText(), json);
	});

	test('Only transforms the selected text when there is a selection', async () => {
		const json = '{"id":9007199254740993}';
		const document = await vscode.workspace.openTextDocument({ content: 'before ' + json + ' after' });
		const editor = await vscode.window.showTextDocument(document);
		editor.selection = new vscode.Selection(0, 7, 0, 7 + json.length);

		await vscode.commands.executeCommand('asciioo.jsonToEscapedJson');
		assert.strictEqual(document.getText(), 'before ' + JSON.stringify(json) + ' after');
	});

	test('Rejects invalid normal JSON', () => {
		assert.throws(() => jsonToEscapedJson('not json'));
	});
});
