// Question 1 – Forms in React Native

export default function Q1() {
  return (
    <div className="question">
      <h2>Question 1: Forms in React Native</h2>

      <div className="question-text">
        <p>
          React Native does not have a <code>&lt;form&gt;</code> element. Looking at the login
          form you built in Prac 6 (<code>LoginForm.jsx</code>), explain how you would rebuild
          it for a mobile app.
        </p>
        <p>
          Which React Native components would replace <code>&lt;form&gt;</code>,{' '}
          <code>&lt;input type="text"&gt;</code>, and <code>&lt;button&gt;</code>? How would
          you handle the submit action without an <code>onSubmit</code> event?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>
          I would use a <code>View</code> as the container, <code>TextInput</code> for the
          email and password fields, and a <code>Button</code> for login. Each input would
          have a value in state and an <code>onChangeText</code> handler, like the controlled
          inputs in my web login form. The button would call a function through
          <code>onPress</code>. That function would prevent an empty submission, send the
          email and password with <code>fetch</code>, and then either show the error or pass
          the returned user to the next screen. React Native does not have a form
          <code>onSubmit</code> event, so the button press is the submit action.
        </p>
      </div>
    </div>
  )
}
