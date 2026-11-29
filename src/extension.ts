import * as vscode from 'vscode';

function formatText(text: string): string {
    let result = '';
    let i = 0;
    let inString = false;
    let inChar = false;
    let inLineComment = false;
    let inBlockComment = false;
    let escape = false;

    const operators = [
        '++', '--',
        '+=', '-=', '*=', '/=', '%=',
        '==', '!=', '<=', '>=',
        '&&', '||',
        '<<', '>>'
    ];

    while(i < text.length) {
        const c = text[i];
        const next = text[i + 1];

        if(inLineComment) {
            result += c;

            if(c === '\n') {
                inLineComment = false;
            }

            i++;
            continue;
        }

        if(inBlockComment) {
            result += c;

            if(c === '*' && next === '/') {
                result += '/';
                i += 2;
                inBlockComment = false;
                continue;
            }

            i++;
            continue;
        }

        if(inString) {
            result += c;

            if(c === '\\' && !escape) {
                escape = true;
            }
            else {
                if(c === '"' && !escape) {
                    inString = false;
                }

                escape = false;
            }

            i++;
            continue;
        }

        if(inChar) {
            result += c;

            if(c === '\\' && !escape) {
                escape = true;
            }
            else {
                if(c === '\'' && !escape) {
                    inChar = false;
                }

                escape = false;
            }

            i++;
            continue;
        }

        if(c === '/' && next === '/') {
            result += '//';
            i += 2;
            inLineComment = true;
            continue;
        }

        if(c === '/' && next === '*') {
            result += '/*';
            i += 2;
            inBlockComment = true;
            continue;
        }

        if(c === '"') {
            result += c;
            inString = true;
            i++;
            continue;
        }

        if(c === '\'') {
            result += c;
            inChar = true;
            i++;
            continue;
        }

        if(c === '\n') {
            result = result.trimEnd() + '\n';
            i++;
            continue;
        }

        if(c === '#') {
            while(i < text.length && text[i] !== '\n') {
                result += text[i];
                i++;
            }

            continue;
        }

        if(c === ' ' || c === '\t') {
            if(result.length > 0 && result[result.length - 1] !== ' ') {
                result += ' ';
            }

            i++;
            continue;
        }

        if(operators.includes(c + next)) {
            const op = c + next;

            if(op === '++' || op === '--') {
                result = result.trimEnd();
                result += op;
            }
            else {
                result = result.trimEnd();
                result += ' ' + op + ' ';
            }

            i += 2;
            continue;
        }

        if(c === '+' || c === '*' || c === '/' ||
           c === '%' || c === '=' || c === '<' ||
           c === '>' || c === '&' || c === '|' ||
           c === '^') {
            result = result.trimEnd();
            result += ' ' + c + ' ';
            i++;
            continue;
        }

        if(c === '-') {
            result = result.trimEnd();

            if(result.endsWith('=')) {
                result += '-';
            }
            else {
                result += ' - ';
            }

            i++;
            continue;
        }

        if(c === '(' || c === '[') {
            result = result.trimEnd();
            result += c;
            i++;
            continue;
        }

        if(c === ')' || c === ']') {
            result = result.trimEnd();
            result += c;
            i++;
            continue;
        }

        if(c === '{') {
            result = result.trimEnd();
            result += ' {';
            i++;
            continue;
        }

        if(c === '}') {
            result = result.trimEnd();
            result += '}';
            i++;
            continue;
        }

        result += c;
        i++;
    }

    return result
        .split('\n')
        .map(line => line.trimEnd())
        .filter(line => line.trim() !== '')
        .join('\n');
}

function commentText(text: string): string {
    const lines = text.split('\n');

    return lines
        .map(line => {
            if(line.trim() === '') {
                return line;
            }

            const spaces = line.length - line.trimStart().length;

            return line.slice(0, spaces) + '// ' + line.slice(spaces);
        })
        .join('\n');
}

function uncommentText(text: string): string {
    const lines = text.split('\n');

    return lines
        .map(line => {
            const match = line.match(/^(\s*)\/\/ ?/);

            if(match) {
                return match[1] + line.slice(match[0].length);
            }

            return line;
        })
        .join('\n');
}

export function activate(context: vscode.ExtensionContext) {
    const formatter = vscode.languages.registerDocumentFormattingEditProvider(
        {
            language: 'cpp'
        },
        {
            provideDocumentFormattingEdits(document) {
                const text = document.getText();
                const newText = formatText(text);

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

    const comment = vscode.commands.registerCommand(
        'littleStyler.comment',
        () => {
            const editor = vscode.window.activeTextEditor;

            if(!editor) {
                return;
            }

            const selection = editor.selection;
            const text = editor.document.getText(selection);
            const newText = commentText(text);

            editor.edit(editBuilder => {
                editBuilder.replace(selection, newText);
            });
        }
    );

    const uncomment = vscode.commands.registerCommand(
        'littleStyler.uncomment',
        () => {
            const editor = vscode.window.activeTextEditor;

            if(!editor) {
                return;
            }

            const selection = editor.selection;
            const text = editor.document.getText(selection);
            const newText = uncommentText(text);

            editor.edit(editBuilder => {
                editBuilder.replace(selection, newText);
            });
        }
    );

    context.subscriptions.push(
        formatter,
        comment,
        uncomment
    );
}

export function deactivate() {}