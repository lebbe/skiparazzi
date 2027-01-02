// Is this a computer with a mouse and a keyboard? The game is made for the phone, so whoever is in doubt gets the words for a phone.
export function isComputer(nav, match) {
  const ua = nav?.userAgent || ''; if (!match || !ua || /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk/i.test(ua) || /Mac/.test(ua) && nav.maxTouchPoints > 1) return false; // an iPad says it is a Mac
  return !!match('(hover:hover) and (pointer:fine)')?.matches;
}
export const computer = isComputer(globalThis.navigator, globalThis.matchMedia?.bind(globalThis));

// The tutorial speaks to a finger. On a computer it speaks to a mouse. (tutorial.js itself is part of the rules, so its words are changed here.)
export const MOUSE_WORDS = {
  'Press and hold again': 'Click and hold again',
  'Drag your finger left': 'Move the mouse left',
  'Drag your finger right': 'Move the mouse right',
  'Release your finger in': 'Release the button in'
};
export const words = (text, pc = computer) => pc && MOUSE_WORDS[text] || text;
// Words in index.html that are different on a computer carry them in data-pc
export function dress(root) { root.classList.toggle('computer', computer); if (computer) for (const el of root.querySelectorAll('[data-pc]')) el.textContent = el.dataset.pc; }
