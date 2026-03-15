import * as vscode from 'vscode';
import generate from './generate';

export function activate(context: vscode.ExtensionContext) {
	vscode.commands.registerCommand('name-drop.generate', () => {
		const editor = vscode.window.activeTextEditor;

		if (!editor) {
			vscode.window.showErrorMessage('No active editor');
			return;
		}

		const varName: string = generate(editor.document.languageId, vscode.env.language);

		editor.edit((editBuilder: vscode.TextEditorEdit) => {
			editBuilder.insert(editor.selection.active, varName);
		});
	});
}

export function deactivate() {}
