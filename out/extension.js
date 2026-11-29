"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const vscode = __importStar(require("vscode"));
function formatText(text) {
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
    while (i < text.length) {
        const c = text[i];
        const next = text[i + 1];
        if (inLineComment) {
            result += c;
            if (c === '\n') {
                inLineComment = false;
            }
            i++;
            continue;
        }
        if (inBlockComment) {
            result += c;
            if (c === '*' && next === '/') {
                result += '/';
                i += 2;
                inBlockComment = false;
                continue;
            }
            i++;
            continue;
        }
        if (inString) {
            result += c;
            if (c === '\\' && !escape) {
                escape = true;
            }
            else {
                if (c === '"' && !escape) {
                    inString = false;
                }
                escape = false;
            }
            i++;
            continue;
        }
        if (inChar) {
            result += c;
            if (c === '\\' && !escape) {
                escape = true;
            }
            else {
                if (c === '\'' && !escape) {
                    inChar = false;
                }
                escape = false;
            }
            i++;
            continue;
        }
        if (c === '/' && next === '/') {
            result += '//';
            i += 2;
            inLineComment = true;
            continue;
        }
        if (c === '/' && next === '*') {
            result += '/*';
            i += 2;
            inBlockComment = true;
            continue;
        }
        if (c === '"') {
            result += c;
            inString = true;
            i++;
            continue;
        }
        if (c === '\'') {
            result += c;
            inChar = true;
            i++;
            continue;
        }
        if (c === '\n') {
            result = result.trimEnd() + '\n';
            i++;
            continue;
        }
        if (c === '#') {
            while (i < text.length && text[i] !== '\n') {
                result += text[i];
                i++;
            }
            continue;
        }
        if (c === ' ' || c === '\t') {
            if (result.length > 0 && result[result.length - 1] !== ' ') {
                result += ' ';
            }
            i++;
            continue;
        }
        if (operators.includes(c + next)) {
            const op = c + next;
            if (op === '++' || op === '--') {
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
        if (c === '+' || c === '*' || c === '/' ||
            c === '%' || c === '=' || c === '<' ||
            c === '>' || c === '&' || c === '|' ||
            c === '^') {
            result = result.trimEnd();
            result += ' ' + c + ' ';
            i++;
            continue;
        }
        if (c === '-') {
            result = result.trimEnd();
            if (result.endsWith('=')) {
                result += '-';
            }
            else {
                result += ' - ';
                i++;
                continue;
            }
            if (c === '(' || c === '[') {
                result = result.trimEnd();
                result += c;
                i++;
                continue;
            }
            if (c === ')' || c === ']') {
                result = result.trimEnd();
                result += c;
                i++;
                continue;
            }
            if (c === '{') {
                result = result.trimEnd();
                result += ' {';
                i++;
                continue;
            }
            if (c === '}') {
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
    function commentText(text) {
        const lines = text.split('\n');
        return lines
            .map(line => {
            if (line.trim() === '') {
                return line;
            }
            const spaces = line.length - line.trimStart().length;
            return line.slice(0, spaces) + '// ' + line.slice(spaces);
        })
            .join('\n');
    }
    function uncommentText(text) {
        const lines = text.split('\n');
        return lines
            .map(line => {
            const match = line.match(/^(\s*)\/\/ ?/);
            if (match) {
                return match[1] + line.slice(match[0].length);
            }
            return line;
        })
            .join('\n');
    }
    export function activate(context) {
        const formatter = vscode.languages.registerDocumentFormattingEditProvider({
            language: 'cpp'
        }, {
            provideDocumentFormattingEdits(document) {
                const text = document.getText();
                const newText = formatText(text);
                const fullRange = new vscode.Range(document.positionAt(0), document.positionAt(text.length));
                return [
                    vscode.TextEdit.replace(fullRange, newText)
                ];
            }
        });
        const comment = vscode.commands.registerCommand('littleStyler.comment', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                return;
            }
            const selection = editor.selection;
            const text = editor.document.getText(selection);
            const newText = commentText(text);
            editor.edit(editBuilder => {
                editBuilder.replace(selection, newText);
            });
        });
        const uncomment = vscode.commands.registerCommand('littleStyler.uncomment', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) {
                return;
            }
            const selection = editor.selection;
            const text = editor.document.getText(selection);
            const newText = uncommentText(text);
            editor.edit(editBuilder => {
                editBuilder.replace(selection, newText);
            });
        });
        context.subscriptions.push(formatter, comment, uncomment);
    }
    export function deactivate() { }
}
//# sourceMappingURL=extension.js.map