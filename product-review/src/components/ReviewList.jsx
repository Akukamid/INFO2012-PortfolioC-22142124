import { useEffect, useState } from 'react'
import ReviewForm from './ReviewForm'

export default function ReviewList() {
  const [reviews, setReviews] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    async function loadReviews() {
      try {
        const response = await fetch('http://localhost:3001/api/reviews')
        if (!response.ok) throw new Error('Request failed')
        const saved = await response.json()
        if (active) setReviews(current => [...current, ...saved])
      } catch {
        if (active) setError('Could not load the saved reviews.')
      }
    }
    loadReviews()
    return () => { active = false }
  }, [])

  return (
    <div className="review-section">
      <ReviewForm onSubmit={review => setReviews(current => [review, ...current])} />
      {error && <p role="alert" className="error">{error}</p>}
      <div className="review-list">
        {reviews.map(review => (
          <article className="review-card" key={review.id}>
            <strong>{review.productTitle}</strong>
            <p>{review.reviewText}</p>
            <small>Rating: {review.rating}/5</small>
          </article>
        ))}
      </div>
    </div>
  )
}
