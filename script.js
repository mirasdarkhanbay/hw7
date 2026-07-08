// ============================================================
// script.js - L 7: JavaScript for the Browser
// Adds interactivity to the Lab 6 portfolio:
//   1) Theme toggle      2) Live character counter
//   3) Project/hobby filter    4) Debugging checkpoints
//
// Loaded with <script src="script.js" defer></script>, so this
// file always runs *after* the HTML has been fully parsed —
// no need to wrap anything in a DOMContentLoaded listener.
// ============================================================

// --- Part 2: select the elements we'll need ---------------------------
const themeBtn      = document.querySelector('#theme-toggle');
const themeLabel    = document.querySelector('#theme-toggle-label');
const msgInput      = document.querySelector('#message');
const counter       = document.querySelector('#char-counter');
const filterBtns    = document.querySelectorAll('.filter-btn');
const projectCards  = document.querySelectorAll('.project-card');

// const for elements that never change once selected.
// let for isDark — it WILL be reassigned every time the button is clicked.
let isDark = false;

// --- Part 3a: Theme toggle ---------------------------------------------
// A small function that flips the theme state and updates the DOM.
function toggleTheme() {
  isDark = !isDark;
  document.body.classList.toggle('dark-mode', isDark);
  themeLabel.textContent = isDark ? 'Light Mode' : 'Dark Mode';
}

themeBtn.addEventListener('click', () => {
  toggleTheme();
  console.log('Theme toggled:', isDark); // debug checkpoint
});

// --- Part 3b: Live character counter -----------------------------------
// Fires on every keystroke in the message textarea (the 'input' event).
msgInput.addEventListener('input', () => {
  const len = msgInput.value.length;
  counter.textContent = `${len}/1000`;
  console.log('Char count:', len); // debug checkpoint
});

// --- Part 3c: Project / hobby filter ------------------------------------
// Each filter button carries data-category; each hobby card carries a
// matching data-category. Clicking a button shows only matching cards.
filterBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    // Part 4: deliberate breakpoint — pauses execution here while
    // DevTools is open. Inspect e.target and category in the Scope panel,
    // then step over to watch the filtering happen line by line.
    //
    // NOTE FOR SUBMISSION: the lab's grading rubric awards points for
    // having a debugger; statement, but the "before you submit" checklist
    // asks for none left active. Demonstrate it while DevTools is open
    // during testing, then comment out the line below before your final
    // submission and mention in your notes where/why you used it.
    //debugger;

    const category = e.target.dataset.category;
    console.log('Filtering by:', category); // debug checkpoint

    // Highlight whichever button is currently active
    filterBtns.forEach((b) => b.classList.remove('active'));
    e.target.classList.add('active');

    // Show/hide project cards depending on the chosen category
    projectCards.forEach((card) => {
      const show = category === 'all' || card.dataset.category === category;
      card.classList.toggle('d-none', !show);
    });
  });
});

// console.table() checkpoint — the fastest way to inspect an array of
// objects while debugging (per the lab's DevTools checklist).
console.table(
  Array.from(projectCards).map((card) => ({
    title: card.querySelector('.card-title')?.textContent.trim(),
    category: card.dataset.category,
  }))
);

// --- Bonus: Active nav highlight -----------------------------------------
// Not shown in the lecture's code samples, but listed in the lab's
// "Before You Submit — Interactivity & UX" checklist: "Active nav link
// updates correctly without a page reload." Uses IntersectionObserver to
// toggle an 'active' class on the nav-link matching whichever section is
// currently in view — no scroll-event math needed.
const navLinks = document.querySelectorAll('#main-nav .nav-link[href^="#"]');
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
          console.log('Active section:', id); // debug checkpoint
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' } // triggers around the vertical middle of the viewport
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

// --- Startup checkpoint --------------------------------------------------
console.log('script.js loaded — theme toggle, character counter, project filter, and nav highlight are wired up.');
