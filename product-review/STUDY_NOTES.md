# Week 7 study notes

## Login and logout

The email and password inputs get their values from React state. Submitting the form sends those values to the login endpoint. A wrong password gives a 401 response. Fetch still returns a response, so the form checks response.ok before passing the user to App.

App starts with user set to null. After login, the user object gives it a name to show in the header. Logout sets user back to null and the login form appears again.

## Where the reviews come from

ReviewList fetches the saved reviews when it mounts. Its effect has an empty dependency array so updating the list doesn't trigger another request. Each card uses the review ID as its key.

## Why a new review disappears

After a successful post, the form passes the new review to the list. The expression `[review, ...current]` puts the new entry first. The Week 7 server returns success without saving it. Logging out and back in loads the seeded reviews again.

## Registration

The terms checkbox uses checked and a boolean state value. The form checks it before sending the request. The registration stub returns a user for the current session. It doesn't create an account for a later login.

## Quick practice

1. Try an incorrect password. Which part of the form handles the 401?
2. Post a review. What changes if the spread is placed before the new review?
3. Log out and back in. Which reviews return, and where were they stored?
