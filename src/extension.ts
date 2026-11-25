import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    const formatter = vscode.languages.registerDocumentFormattingEditProvider(
        {
            language: 'cpp'
        },
        {
            provideDocumentFormattingEdits(document) {
                const text = document.getText();
                let newText = '';
                const operators = ['++', '--', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<=', '>=', '&&', '||'];
                for(let i = 0; i < text.length; i++) {
                    if(operators.includes(text[i] + text[i + 1])) {
                        if(text[i] + text[i + 1] === '++' || text[i] + text[i + 1] === '--') {
                            newText += text[i] + text[i + 1];
                        }
                        else {
                            newText += ' ' + (text[i] + text[i + 1]) + ' ';
                        }
                        i++;
                        continue;
                    }
                    if(text[i] === '-') {
                        if(newText.trimEnd().endsWith('=')) {
                            newText += '-';
                        }
                        else {
                            newText += ' - ';
                        }
                        continue;
                    }
                    if(text[i] === '+' || text[i] === '*' || text[i] === '/' || text[i] === '%' || text[i] === '=' || text[i] === '<' || text[i] === '>' || text[i] === '&' || text[i] === '|' || text[i] === '^') {
                        newText += ' ' + text[i] + ' ';
                        continue;
                    }
                    if(text[i] === '(' || text[i] === '[' || text[i] === '{') {
                        newText += text[i];
                        continue;
                    }
                    if(text[i] === ')' || text[i] === ']' || text[i] === '}') {
                        newText = newText.trimEnd();
                        newText += text[i];
                        continue;
                    }
                    newText += text[i];
                }
                const fullRange = new vscode.Range(
                    document.positionAt(0),
                    document.positionAt(text.length)
                );
                return [
                    vscode.TextEdit.replace(fullRange, newText)
                ];
            }
        }
    );
    context.subscriptions.push(formatter);
}

export function deactivate() {}