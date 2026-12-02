// NEW REVIEWER: copy this file, rename it (e.g. "thermodynamics.js"),
// then change the id, title, subject, and cards. After that, add it to index.html:
//   <script src="decks/thermodynamics.js"></script>
window.DECKS = window.DECKS || [];
window.DECKS.push({
  id: "my-new-deck",            // no spaces, lowercase, unique
  title: "My New Reviewer",
  subject: "Subject name · optional",
  source: { file: "files/my-new-deck.pdf", label: "Original notes (PDF)" },  // optional: delete this line if there is no source
  cards: [
    // ["Question", "Correct answer", "Explanation (optional)", [3 wrong choices], [other accepted answers for Identification]]
    //
    // - Wrong choices (4th): used for Multiple Choice and True/False. If missing, they are picked automatically from other cards.
    // - Accepted answers (5th): used for Identification. Short lowercase versions, e.g. ["lost wax", "precision casting"].
    //   Capital letters and punctuation don't matter, and small typos are accepted.
    // - An answer longer than 6 words with no 5th part is left out of Identification (it still works in the other types).
    ["Question 1?", "Answer 1", "Optional explanation", ["Wrong A", "Wrong B", "Wrong C"], ["answer one", "ans 1"]],
    ["Question 2?", "Answer 2", ""]
  ]
});
