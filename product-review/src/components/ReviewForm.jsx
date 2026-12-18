import { useState } from 'react'

export default function ReviewForm({ onSubmit }) {
  const [productTitle, setProductTitle] = useState('')
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState('3')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  async function postReview(event) {
    event.preventDefault()
    setError('')
    const review = { productTitle, reviewText, rating: Number(rating) }
    const token = sessionStorage.getItem('authToken')
    setSending(true)
    try {
      const response = await fetch('http://localhost:3001/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` })
        },
        body: JSON.stringify(review)
      })
      if (!response.ok) throw new Error('Request failed')
      onSubmit(await response.json())
      setProductTitle('')
      setReviewText('')
      setRating('3')
    } catch {
      setError('Could not post the review. Please try again.')
    } finally {
      setSending(false)
    }
  }

  return (
    <form className="review-form" onSubmit={postReview}>
      <h3>Write a Review</h3>
      <label>Product title <input type="text" required value={productTitle} onChange={e => setProductTitle(e.target.value)} /></label>
      <label>Review <textarea value={reviewText} onChange={e => setReviewText(e.target.value)} /></label>
      <label>Rating
        <select value={rating} onChange={e => setRating(e.target.value)}>
          {[1, 2, 3, 4, 5].map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button disabled={sending} type="submit">Post Review</button>
    </form>
  )
}
