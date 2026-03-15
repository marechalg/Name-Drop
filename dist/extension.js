"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/extension.ts
var extension_exports = {};
__export(extension_exports, {
  activate: () => activate,
  deactivate: () => deactivate
});
module.exports = __toCommonJS(extension_exports);
var vscode = __toESM(require("vscode"));

// src/generate.ts
var syllables = [
  "ab",
  "ac",
  "ad",
  "al",
  "an",
  "ar",
  "at",
  "ba",
  "be",
  "bi",
  "bo",
  "ca",
  "ce",
  "ch",
  "ci",
  "co",
  "da",
  "de",
  "di",
  "do",
  "el",
  "en",
  "er",
  "es",
  "ex",
  "fa",
  "fe",
  "fi",
  "fo",
  "ge",
  "gi",
  "go",
  "ha",
  "he",
  "hi",
  "ho",
  "id",
  "il",
  "in",
  "ir",
  "is",
  "it",
  "ja",
  "jo",
  "ka",
  "ke",
  "ki",
  "ko",
  "la",
  "le",
  "li",
  "lo",
  "ma",
  "me",
  "mi",
  "mo",
  "na",
  "ne",
  "ni",
  "no",
  "ob",
  "od",
  "of",
  "ol",
  "on",
  "op",
  "or",
  "ot",
  "pa",
  "pe",
  "pi",
  "po",
  "qu",
  "ra",
  "re",
  "ri",
  "ro",
  "sa",
  "se",
  "sh",
  "si",
  "so",
  "st",
  "ta",
  "te",
  "th",
  "ti",
  "to",
  "tr",
  "un",
  "up",
  "ur",
  "us",
  "ut",
  "va",
  "ve",
  "vi",
  "vo",
  "wa",
  "we",
  "wi",
  "wo",
  "xe",
  "ya",
  "ye",
  "yo",
  "za",
  "ze",
  "zi",
  "zo"
];
function generate() {
  const syllableCount = Math.floor(Math.random() * 3) + 2;
  let name = "";
  for (let i = 0; i < syllableCount; i++) {
    const syllable = syllables[Math.floor(Math.random() * syllables.length)];
    name += i !== 0 ? syllable.charAt(0).toUpperCase() + syllable.slice(1) : syllable;
  }
  return name;
}

// src/extension.ts
function activate(context) {
  vscode.commands.registerCommand("name-drop.generate", () => {
    const editor = vscode.window.activeTextEditor;
    const varName = generate();
    editor?.edit((editBuilder) => {
      editBuilder.insert(editor.selection.active, varName);
    });
  });
}
function deactivate() {
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  activate,
  deactivate
});
//# sourceMappingURL=extension.js.map
