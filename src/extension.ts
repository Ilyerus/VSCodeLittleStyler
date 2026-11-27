import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    const formatter = vscode.languages.registerDocumentFormattingEditProvider(
        {
            //регистрируем форматтер
            language: 'cpp'
        },
        {
            provideDocumentFormattingEdits(document) {
                //получает документ
                //возвращает исправленный текси
                const text = document.getText();
                let newText = '';
                const operators = ['++', '--', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<=', '>=', '&&', '||'];
                for(let i = 0; i < text.length; i++) {
                    //смотрит на двойные операторы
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
                    //чек на отрицательное значение
                    if(text[i] === '-') {
                        if(newText.trimEnd().endsWith('=')) {
                            newText += '-';
                        }
                        else {
                            newText += ' - ';
                        }
                        continue;
                    }
                    //операторы
                    if(text[i] === '+' || text[i] === '*' || text[i] === '/' || text[i] === '%' || text[i] === '=' || text[i] === '<' || text[i] === '>' || text[i] === '&' || text[i] === '|' || text[i] === '^') {
                        newText += ' ' + text[i] + ' ';
                        continue;
                    }
                    //скобки открываются
                    if(text[i] === '(' || text[i] === '[' || text[i] === '{') {
                        newText += text[i];
                        continue;
                    }
                    //скобки закрываются
                    if(text[i] === ')' || text[i] === ']' || text[i] === '}') {
                        newText = newText.trimEnd();
                        newText += text[i];
                        continue;
                    }
                    newText += text[i];
                }
                const fullRange = new vscode.Range(document.positionAt(0),document.positionAt(text.length));
                return [vscode.TextEdit.replace(fullRange, newText)];
            }
        }
    );
    context.subscriptions.push(formatter);
}

export function deactivate() {}