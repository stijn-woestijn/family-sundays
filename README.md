# Family Sundays

A shared planner for who brings lunch on Family Sundays (every other Sunday), with a yearly tally and a suggestion for who's next.

- Site: https://stijn-woestijn.github.io/family-sundays/
- Sign-ups are stored in Firebase Firestore under a private family code. The code is not in this repository; share the link with `#code=…` at the end, or enter the code on the page once per phone.
- `firebase-config.js` holds the (public) Firebase web config.
- `firestore.rules` holds the database rules; paste them into Firebase console → Firestore → Rules.
