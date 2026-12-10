// Silicon Valley 1995 puzzles: Fiber Optics (the Angkor mirror engine; tools/gen_siliconvalley.py checks every switch
// setting and keeps boards with exactly one solution) and The Password (the Paris code-breaking engine).
import { equinoxMirrors } from './puzzles3.js';
import { queensCipher } from './puzzles23.js';

/* ===================== FIBER OPTICS (mirror engine) ===================== */
const FIBER = [{"w":6,"h":6,"sun":1,"rows":["..MS.M","....M.","..M.M.","..#.M.","..#...","#...M."],"init":"1000110","sol":"0001010","par":3,"path":4},{"w":7,"h":7,"sun":2,"rows":[".....MM",".......","#..ML..","M...S..","M.M....","..MM...","..##.#M"],"init":"111100011","sol":"110011101","par":6,"path":6},{"w":7,"h":7,"sun":4,"rows":[".#M....","#......",".MS#M.#","MM.....","L....M.","M.L..MM",".M....M"],"init":"00111100010","sol":"00100010010","par":4,"path":6}];
const FIBER_TEXT = [
  { title: 'One rack', tip: 'The laser fires from the right. Tap a switch to flip its mirror. Guide the light to the receiver 🖥️. Equipment racks block the light.', fact: 'Fiber-optic cables carry information as pulses of laser light through glass threads thinner than a hair. One fiber can carry millions of phone calls at once.' },
  { title: 'The server room', tip: 'Repeaters 📶 must be lit on the way: the light has to pass through every one before it reaches the receiver.', fact: 'In 1988 the first transatlantic fiber-optic cable, TAT-8, linked the United States, Britain and France. Soon fiber cables crossed every ocean, carrying the internet between continents.' },
  { title: 'The whole network', tip: 'Work backwards from the receiver: which way must the light enter it? Some switches are decoys.', fact: 'The internet began as ARPANET, a US military research network from 1969, built during the Cold War. In the 1990s it opened to businesses and the public, and grew faster than any technology before it.' },
];
export function fiberOptics(progress = null) {
  return equinoxMirrors(progress, { levels: FIBER, text: FIBER_TEXT, name: 'Fiber Optics', skin: 'fiber', src: '🔴', goal: '🖥️', goalName: 'Receiver', lamp: '📶', lampName: 'Repeater (must be lit)', mirror: 'Switch mirror (tap to turn)', pillar: 'Equipment rack (blocks light)',
    side: '<p><b>Connect the network.</b></p><p>🔴 The laser fires from the right. Tap a switch to turn its mirror.</p>', halfLit: 'The signal arrives, but a repeater is dark. The data will be garbled.', done: 'Connected!', next: 'Next room ▸' });
}

/* ===================== THE PASSWORD (code-breaking engine) ===================== */
const PASS = [{"pegs":3,"symbols":5,"repeat":false,"best":4,"secret":[3,4,1]},{"pegs":4,"symbols":6,"repeat":false,"best":5,"secret":[3,5,1,2]},{"pegs":4,"symbols":6,"repeat":true,"best":5,"secret":[5,2,5,1]}];
const PASS_SYM = ['💾', '🖱️', '📀', '⌨️', '📡', '🔋'];
const PASS_TEXT = [
  { title: 'A weak password', tip: 'Linh set a short code on the test server. Guess it. ● means a symbol is right and in the right place. ○ means a symbol is in the code but in the wrong place. No symbol repeats.', fact: 'Early computer systems often had weak passwords, or none. As millions of people went online in the 1990s, computer security and hacking became global problems.' },
  { title: 'A longer password', tip: 'Four symbols from six, no repeats. A guess with no ● and no ○ tells you four symbols to forget.', fact: 'Every extra symbol makes a password many times harder to guess. Today, strong passwords are long, and good systems lock out anyone who guesses too many times.' },
  { title: 'The admin password', tip: 'This time a symbol may appear more than once. Count carefully: one ○ for each symbol that is in the code, as many times as it is there.', fact: 'Encryption, scrambling data so only the right person can read it, made online shopping and banking possible. In 1995, Netscape\'s browser added secure connections for credit card payments.' },
];
export function thePassword(progress = null) {
  return queensCipher(progress, { levels: PASS, text: PASS_TEXT, sym: PASS_SYM, name: 'The Password', send: '⏎ Log in', win: 'Access granted. Now let\'s make a stronger password.', done: 'Access granted!', last: 'Admin access granted!', next: 'Next server ▸' });
}
