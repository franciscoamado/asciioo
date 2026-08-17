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

	test('Rejects invalid normal JSON', () => {
		assert.throws(() => jsonToEscapedJson('not json'));
	});
});
