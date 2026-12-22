/* Builds abjad/data/ar.js, the Arabic interface of the course.      Run: node build.js, then: node ../abjad-check/check.js ar
   sentences.json  English sentence -> Arabic. {0}, {1}... stand for the Arabic examples inside the sentence.
   fix.js          whole questions rewritten by hand (lesson.question number)
   exn.txt         short grammar notes beside an example (English|Arabic)
   extra.js        writing tasks and intensive sessions        ui.js  buttons, messages and page texts
   The check lists anything still in English: add it to the right file and build again. */
const fs = require('fs'), path = require('path');
const at = f => path.join(__dirname, f), J = o => JSON.stringify(o).replace(/<\/script/g, '<\\/script'), lines = o => J(o).replace(/","/g, '",\n"');
const D = JSON.parse(fs.readFileSync(at('sentences.json'), 'utf8'));
const { write, ses } = require('./extra.js'), { UI, UIH, PAT } = require('./ui.js');
const notes = {};
fs.readFileSync(at('exn.txt'), 'utf8').trim().split(/\r?\n/).forEach(l => { const i = l.indexOf('|'); notes[l.slice(0, i)] = l.slice(i + 1); });
let s = fs.readFileSync(at('engine.js'), 'utf8');
const put = (mark, text) => { if (!s.includes(mark)) throw new Error('missing ' + mark); s = s.split(mark).join(text); };
put('/*DICT*/{}', lines(D)); put('/*EXN*/{}', lines(notes)); put('/*FIX*/{}', J(require('./fix.js')));
put('/*WRITE*/{}', J(write)); put('/*SES*/{}', J(ses)); put('/*UI*/{}', lines(UI)); put('/*UIH*/{}', J(UIH)); put('/*PAT*/[]', PAT);
new Function(s);                                       // stop here if the result is not valid JavaScript
fs.writeFileSync(path.join(__dirname, '../../abjad/data/ar.js'), s);
console.log('abjad/data/ar.js', s.length, 'characters,', Object.keys(D).length, 'sentences');
