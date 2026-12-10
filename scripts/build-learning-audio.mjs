import { readFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';

// The public language cards are also the source for the audio clips.
const page = readFileSync('index.html', 'utf8');
const payload = page.match(/const studyPhraseGroups = (\{[\s\S]*?\n  \});/);
if (!payload) throw new Error('Language cards are missing from index.html');
const cards = JSON.parse(payload[1]);
const voices = { en: 'en-us', zh: 'cmn', fr: 'fr', es: 'es', ar: 'ar' };
let total = 0;
for (const [context, rows] of Object.entries(cards)) {
  if (!/^[a-z]+$/.test(context) || !Array.isArray(rows)) throw new Error('Invalid lesson context');
  for (const [column, [language, voice]] of Object.entries(voices).entries()) {
    const folder = join(process.argv[2] || 'dist/learning-audio', language, context);
    mkdirSync(folder, { recursive: true });
    for (const [index, row] of rows.entries()) {
      const phrase = row[1 + column];
      if (typeof phrase !== 'string' || !phrase.trim()) throw new Error('Missing phrase: ' + language + '/' + context + '/' + index);
      const wave = execFileSync('espeak-ng', ['-v', voice, '-s', '142', '--stdout', '--stdin'], { input: phrase + '\n' });
      const file = join(folder, (index + 1) + '.mp3');
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', 'pipe:0', '-c:a', 'libmp3lame', '-ar', '44100', '-b:a', '48k', file], { input: wave });
      if (statSync(file).size < 500) throw new Error('Invalid audio: ' + file);
      total++;
    }
  }
}
console.log('Built ' + total + ' public MP3 clips.');
