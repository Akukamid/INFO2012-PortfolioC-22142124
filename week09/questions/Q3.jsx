// Question 3 – Security Audit Using JWT

export default function Q3() {
  return (
    <div className="question">
      <h2>Question 3: Security Audit</h2>

      <div className="question-text">
        <p>A teammate has written the following React Native code to save the JWT after login:</p>
        <pre><code>{`import AsyncStorage from '@react-native-async-storage/async-storage'

async function saveToken(token) {
  await AsyncStorage.setItem('jwt', token)
}`}</code></pre>
        <p>
          Identify the security concern with this approach. What should be used instead, and
          why is it more secure on both iOS and Android?
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>
          AsyncStorage is available to other code running in the app, so putting a JWT there
          leaves a valuable credential in an unencrypted store. If the device is compromised
          or another piece of code can read the storage, the token could be copied and used
          as the user. I would use <code>expo-secure-store</code> instead. It uses the iOS
          Keychain and Android Keystore, which are protected by the operating system and are
          designed for secrets. It does not make a stolen unlocked phone harmless, but it is a
          much better place for a token than ordinary key-value storage.
        </p>
      </div>
    </div>
  )
}
