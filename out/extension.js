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
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
function activate(context) {
    const formatter = vscode.languages.registerDocumentFormattingEditProvider({
        //регистрируем форматтер
        language: 'cpp'
    }, {
        provideDocumentFormattingEdits(document) {
            //получает документ
            //возвращает исправленный текси
            const text = document.getText();
            let newText = '';
            const operators = ['++', '--', '+=', '-=', '*=', '/=', '%=', '==', '!=', '<=', '>=', '&&', '||'];
            for (let i = 0; i < text.length; i++) {
                //смотрит на двойные операторы
                if (operators.includes(text[i] + text[i + 1])) {
                    if (text[i] + text[i + 1] === '++' || text[i] + text[i + 1] === '--') {
                        newText += text[i] + text[i + 1];
                    }
                    else {
                        newText += ' ' + (text[i] + text[i + 1]) + ' ';
                    }
                    i++;
                    continue;
                }
                //чек на отрицательное значение
                if (text[i] === '-') {
                    if (newText.trimEnd().endsWith('=')) {
                        newText += '-';
                    }
                    else {
                        newText += ' - ';
                    }
                    continue;
                }
                //операторы
                if (text[i] === '+' || text[i] === '*' || text[i] === '/' || text[i] === '%' || text[i] === '=' || text[i] === '<' || text[i] === '>' || text[i] === '&' || text[i] === '|' || text[i] === '^') {
                    newText += ' ' + text[i] + ' ';
                    continue;
                }
                //скобки открываются
                if (text[i] === '(' || text[i] === '[' || text[i] === '{') {
                    newText += text[i];
                    continue;
                }
                //скобки закрываются
                if (text[i] === ')' || text[i] === ']' || text[i] === '}') {
                    newText = newText.trimEnd();
                    newText += text[i];
                    continue;
                }
                newText += text[i];
            }
            const fullRange = new vscode.Range(document.positionAt(0), document.positionAt(text.length));
            return [vscode.TextEdit.replace(fullRange, newText)];
        }
    });
    context.subscriptions.push(formatter);
}
function deactivate() { }
//# sourceMappingURL=extension.js.map