# Week 8 — Accounts and reviews

**What changed since Week 7?** Registration now writes a user to SQLite. Login compares the submitted password with the saved bcrypt hash. Both routes return a signed token and the public user fields.

**How does a review get its owner?** The browser sends the token with the review. The server verifies the signature and uses the ID from that token when it saves the row. The form only supplies the product title, review text and rating.

**What survives a refresh?** The review stays in SQLite. The token stays in session storage for the tab, but refreshing resets the React user state, so the login screen appears again. Signing back in loads the saved review. Logging out clears the token.

**What do the status codes mean here?** A missing or invalid token gives 401 on a protected route. A signed-in user who does not own a requested detail record gets 403. A missing record gives 404. The shared review list still shows reviews as the practical requires.

**Quick check:** Register a test account, log out and log back in. Post a review, refresh, then sign back in. The same review should still be in the list.
