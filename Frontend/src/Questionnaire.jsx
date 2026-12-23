import { useState } from 'react'
import './Questionnaire.css'
import LocationAccess from './LocationAccess'

const questions = [
  {
    id: 'selfType',
    category: 'YOUR SKIN',
    question: 'How would you describe your skin type?',
    description: 'Pick the closest match.',
    options: [
      'Dry',
      'Oily',
      'Combination',
      'Normal',
      'Sensitive',
      'Not sure'
    ]
  },
  {
    id: 'skinType',
    category: 'YOUR SKIN',
    question: 'A few hours after washing, how does your skin feel?',
    description: 'Think of when you have nothing applied.',
    options: [
      'Tight or flaky',
      'Shiny all over',
      'Shiny on forehead and nose only',
      'Comfortable',
      'Not sure'
    ]
  },
  {
    id: 'concerns',
    category: 'YOUR SKIN',
    question: 'Which concerns matter most right now?',
    description: 'Choose up to two.',
    multiple: true,
    max: 2,
    options: [
      'Acne and breakouts',
      'Dryness',
      'Redness and irritation',
      'Uneven skin tone',
      'Excess oil',
      'Fine lines and wrinkles',
      'Dullness'
    ]
  },
  {
    id: 'reactions',
    category: 'YOUR SKIN',
    question: 'In the past year, has a product made your skin sting, turn red or break out?',
    description: 'This helps us judge sensitivity.',
    options: [
      'No',
      'Once or twice',
      'Several times',
      'I have not tried anything new'
    ]
  },
  {
    id: 'routine',
    category: 'YOUR SKIN',
    question: 'What is in your routine now?',
    description: 'Select all that apply.',
    multiple: true,
    exclusive: 'None of these',
    options: [
      'Cleanser',
      'Moisturizer',
      'Sunscreen',
      'Retinoid',
      'Exfoliating acids',
      'None of these'
    ]
  },
  {
    id: 'avoid',
    category: 'YOUR SKIN',
    question: 'Is there anything you need to avoid?',
    description: 'Select all that apply.',
    multiple: true,
    exclusive: 'Nothing I know of',
    options: [
      'Fragrance',
      'Certain ingredients',
      'Something a doctor told me not to use',
      'Nothing I know of'
    ]
  },
  {
    id: 'outdoors',
    category: 'YOUR ENVIRONMENT',
    question: 'On a typical day, how long are you outside in daylight?',
    description: 'A rough guess is fine.',
    options: [
      'Under 30 minutes',
      '30 minutes to 2 hours',
      '2 to 4 hours',
      'Over 4 hours'
    ]
  },
  {
    id: 'air',
    category: 'YOUR ENVIRONMENT',
    question: 'Where you spend most of the day, how is the air?',
    description: 'Indoor air affects skin too.',
    options: [
      'Air-conditioned',
      'Heated',
      'Humid',
      'Changes often',
      'Not sure'
    ]
  },
  {
    id: 'weather',
    category: 'YOUR ENVIRONMENT',
    question: 'What happens to your skin when the weather changes?',
    description: 'Select all that apply.',
    multiple: true,
    exclusive: 'No pattern that I have noticed',
    options: [
      'Drier in cold weather',
      'Oilier in hot weather',
      'More breakouts in humid weather',
      'Irritated when the weather shifts',
      'No pattern that I have noticed'
    ]
  },
  {
    id: 'goals',
    category: 'YOUR GOALS',
    question: 'What would you check ClimAdapt for each morning?',
    description: 'Select all that apply.',
    multiple: true,
    options: [
      'What to use today',
      'UV protection',
      'Which product to skip',
      'Tracking flare-ups'
    ]
  }
]

function Questionnaire() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)
  const [error, setError] = useState(false)

  const question = questions[currentQuestion]
  const currentAnswer = answers[question.id]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  function selectAnswer(option) {
    setError(false)

    setAnswers(previous => {
      if (!question.multiple) {
        return { ...previous, [question.id]: option }
      }

      const selected = previous[question.id] || []
      let updated

      if (selected.includes(option)) {
        updated = selected.filter(item => item !== option)
      } else if (option === question.exclusive) {
        updated = [option]
      } else {
        updated = [...selected.filter(item => item !== question.exclusive), option]
        // keep only the newest picks when there is a limit
        if (question.max) updated = updated.slice(-question.max)
      }

      return { ...previous, [question.id]: updated }
    })
  }

  function goNext() {
    const hasAnswer = Array.isArray(currentAnswer)
      ? currentAnswer.length > 0
      : Boolean(currentAnswer)

    if (!hasAnswer) {
      setError(true)
      return
    }

    setError(false)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(previous => previous + 1)
    } else {
      setFinished(true)
    }
  }

  function goBack() {
    setError(false)

    if (finished) {
      setFinished(false)
    } else if (currentQuestion > 0) {
      setCurrentQuestion(previous => previous - 1)
    }
  }

  function restartQuestionnaire() {
    setAnswers({})
    setCurrentQuestion(0)
    setFinished(false)
    setError(false)
  }

  if (finished) {
    return (
      <main className="questionnaire">
        <div className="questionnaire-card results-card">
          <p className="question-category">YOUR CLIMADAPT PROFILE</p>
          <h1>Your skin, understood.</h1>
          <p className="question-description">
            Here's a look at the information you've shared with us.
          </p>

          <div className="profile-results">
            {questions.map(item => (
              <div className="profile-result" key={item.id}>
                <span>{item.question}</span>
                <strong>
                  {Array.isArray(answers[item.id])
                    ? answers[item.id].join(', ')
                    : answers[item.id]}
                </strong>
              </div>
            ))}
          </div>

          <LocationAccess />

          <button type="button" className="continue-button">
            See skin profile
          </button>

          <div className="question-navigation">
            <button className="back-button" onClick={goBack}>
              ← Edit answers
            </button>
            <button className="continue-button" onClick={restartQuestionnaire}>
              Start again →
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="questionnaire">
      <div className="questionnaire-card">

        <header className="questionnaire-header">
          <span className="brand-name">ClimAdapt<span>®</span></span>
          <span className="question-count">
            {String(currentQuestion + 1).padStart(2, '0')} / {String(questions.length).padStart(2, '0')}
          </span>
        </header>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <section className="question-content">
          <p className="question-category">{question.category}</p>

          <h1>{question.question}</h1>

          <p className="question-description">{question.description}</p>

          <div className="answer-options">
            {question.options.map((option, index) => {
              const selected = question.multiple
                ? (currentAnswer || []).includes(option)
                : currentAnswer === option

              return (
                <button
                  key={option}
                  type="button"
                  className={`answer-option ${selected ? 'selected' : ''}`}
                  aria-pressed={selected}
                  onClick={() => selectAnswer(option)}
                >
                  <span className="option-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="option-text">{option}</span>
                  <span className="option-check">
                    {selected ? '✓' : ''}
                  </span>
                </button>
              )
            })}
          </div>

          {error && (
            <p className="answer-error">Please select an answer to continue.</p>
          )}
        </section>

        <footer className="question-navigation">
          <button
            className="back-button"
            onClick={goBack}
            disabled={currentQuestion === 0}
          >
            ← Back
          </button>

          <button className="continue-button" onClick={goNext}>
            {currentQuestion === questions.length - 1
              ? 'Create my profile'
              : 'Continue'}
            {' '}→
          </button>
        </footer>

      </div>
    </main>
  )
}

export default Questionnaire