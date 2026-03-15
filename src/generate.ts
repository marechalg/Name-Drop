import fs from 'fs';
import path from 'path';

const langs = fs.readdirSync(path.join(__dirname, 'syls'));

export default function generate(language: string, locale: string): string {
    const lang = langs.includes(`${language}.ts`) ? language : 'en';
    const syls = require(`./syls/${lang}`).syls;

    const syllableCount = Math.floor(Math.random() * 3) + 1;

    let name = '';

    do {
        for (let i = 0; i < syllableCount; i++) {
        const syllable = syls[Math.floor(Math.random() * syls.length)];
        name += i !== 0 ? syllable.charAt(0).toUpperCase() + syllable.slice(1) : syllable;
    } while (true);

    return name;
}