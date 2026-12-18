// Question 2 – Storage and JWT on Mobile

export default function Q2() {
  return (
    <div className="question">
      <h2>Question 2: Storage on Mobile</h2>

      <div className="question-text">
        <p>
          <code>sessionStorage</code> and <code>localStorage</code> do not exist in React
          Native. In Prac 7 you stored the JWT in <code>sessionStorage</code> so the user
          stayed logged in.
        </p>
        <p>
          Explain why browser storage APIs are unavailable on mobile, and name the React
          Native library that replaces them. What is the difference between{' '}
          <code>AsyncStorage</code> and <code>SecureStore</code>, and which would you use
          for a JWT token? Why?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>
          These storage APIs belong to the browser, so a React Native app does not have a
          browser window or the browser storage object behind them. The usual React Native
          option is <code>@react-native-async-storage/async-storage</code>. AsyncStorage is
          useful for ordinary settings, but it is not encrypted. Expo SecureStore uses the
          phone's protected storage and is the better choice for a JWT because the token can
          be used to access the account. I would keep the JWT in SecureStore and only read it
          when an authenticated request needs it.
        </p>
      </div>
    </div>
  )
}
