import { useState } from 'react'
import Q1 from '../questions/Q1.jsx'
import Q2 from '../questions/Q2.jsx'
import Q3 from '../questions/Q3.jsx'
import Q4 from '../questions/Q4.jsx'
import Q5 from '../questions/Q5.jsx'

export default function App() {
  const [activeQuestion, setActiveQuestion] = useState(1)

  const questions = [Q1, Q2, Q3, Q4, Q5]
  const ActiveQuestion = questions[activeQuestion - 1]

  return (
    <div className="app">
      <h1>React Native Reflection</h1>
      <p className="progress" aria-live="polite">
        Question {activeQuestion} of {questions.length}
      </p>
      <nav aria-label="Reflection questions">
        {questions.map((_, index) => {
          const number = index + 1
          return (
            <button
              type="button"
              key={number}
              className={number === activeQuestion ? 'active' : ''}
              onClick={() => setActiveQuestion(number)}
            >
              Q{number}
            </button>
          )
        })}
      </nav>
      <ActiveQuestion />
    </div>
  )
}
