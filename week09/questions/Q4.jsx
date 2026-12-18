// Question 4 – Converting ReviewList in React to FlatList in RN

export default function Q4() {
  return (
    <div className="question">
      <h2>Question 4: Converting ReviewList to FlatList</h2>

      <div className="question-text">
        <p>
          Here is the <code>ReviewList.jsx</code> component from the Movie Review App:
        </p>
        <pre><code>{`export default function ReviewList({ reviews }) {
  return (
    <div className="review-list">
      {reviews.map(r => (
        <div key={r.id} className="card">
          <strong>{r.title}</strong>
          <p>{r.body}</p>
          <small>Rating: {r.rating}/5</small>
        </div>
      ))}
    </div>
  )
}`}</code></pre>
        <p>
          Sketch how you would rewrite this component for React Native using{' '}
          <code>FlatList</code>. Your answer should show the <code>FlatList</code> props you
          would use (<code>data</code>, <code>keyExtractor</code>, <code>renderItem</code>)
          and replace the <code>div</code> and <code>p</code> elements with their React
          Native equivalents.
        </p>
      </div>

      <div className="answer">
        <h3>Your Answer</h3>
        <p>
          I would replace the web elements with a <code>FlatList</code>. The list owns the
          repeated rendering, so I would pass the reviews as <code>data</code>, use the ID in
          <code>keyExtractor</code>, and put the card markup in <code>renderItem</code>.
        </p>
        <pre><code>{`import { FlatList, Text, View } from 'react-native'

export default function ReviewList({ reviews }) {
  return (
    <FlatList
      data={reviews}
      keyExtractor={review => String(review.id)}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text>{item.body}</Text>
          <Text>Rating: {item.rating}/5</Text>
        </View>
      )}
    />
  )
}`}</code></pre>
      </div>
    </div>
  )
}
