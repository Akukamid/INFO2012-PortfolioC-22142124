# Week 9 notes

## React web and React Native

React Native still uses components, props and state, but the output is native mobile UI
instead of HTML. A web `div` becomes a `View`, normal text is put inside `Text`, and CSS
class names are replaced with JavaScript style objects.

## Forms

There is no web form submit event in React Native. I would keep the input values in state,
use `TextInput` with `onChangeText`, and call the login function from a `Button` or another
pressable component. That function can validate the fields and make the same API request.

## Token storage

`sessionStorage` works in a browser because it belongs to the browser environment. A mobile
app should use SecureStore for a JWT because it uses the protected storage provided by iOS
and Android. AsyncStorage is fine for non-sensitive preferences, but it is not the first
choice for an authentication token.

## FlatList

`FlatList` is designed for a scrolling collection. `data` is the array, `keyExtractor`
gives each item a stable key, and `renderItem` returns the card. It is the mobile equivalent
of mapping over an array of cards, with better list behaviour for a long screen.

## Navigation in this app

`activeQuestion` stores a number from 1 to 5. The array of question components is indexed
with that number, and the selected button receives the `active` class. The progress line
comes from the same state, so it cannot get out of sync with the question on screen.
