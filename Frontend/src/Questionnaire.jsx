
import { useState } from 'react'
import './Questionnaire.css'

const questions = [
  {
    category: 'GETTING TO KNOW YOUR SKIN',
    question: 'How would you describe your skin type?',
    description: "Every skin journey is different. Let's start with yours.",
    multiple: false,
    options: ['Dry', 'Oily', 'Combination', 'Normal', 'Sensitive', 'Not sure']
  },
  {
    category: 'YOUR SKIN CONCERNS',
    question: 'What are your biggest skincare concerns?',
    description: 'Select everything you would like to address.',
    multiple: true,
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
    category: 'YOUR SKIN CONCERNS',
    question: 'How does your skin typically react to new skincare products?',
    description: 'Help us understand how sensitive your skin may be.',
    multiple: false,
    options: [
      'Rarely experiences irritation',
      'Sometimes experiences irritation',
      'Frequently experiences irritation',
      'Not sure'
    ]
  },
  {
    category: 'YOUR ENVIRONMENT',
    question: 'How often are you exposed to outdoor conditions?',
    description: 'Think about your typical day.',
    multiple: false,
    options: ['Rarely', 'Occasionally', 'Frequently', 'Most of the day']
  },
  {
    category: 'YOUR ENVIRONMENT',
    question: 'What type of environment do you spend most of your time in?',
    description: 'Your surroundings can influence your skin.',
    multiple: false,
    options: [
      'Urban (city environment)',
      'Suburban',
      'Rural',
      'Mostly indoors'
    ]
  },
  {
    category: 'YOUR ENVIRONMENT',
    question: 'Have you noticed your skin changing with the weather?',
    description: 'Think about different seasons and weather conditions.',
    multiple: false,
    options: [
      'My skin becomes drier in cold weather',
      'My skin becomes oilier in hot weather',
      'I experience more breakouts in humid weather',
      'My skin becomes irritated during weather changes',
      "I haven't noticed a pattern"
    ]
  },
  {
    category: 'YOUR GOALS',
    question: 'What would you most like ClimAdapt to help you with?',
    description: 'Choose the benefits that matter most to you.',
    multiple: true,
    options: [
      'Understanding how weather affects my skin',
      'Personalized skincare recommendations',
      'Adjusting my skincare to daily weather',
      'Finding products suited to my skin concerns',
      'Understanding environmental effects on my skin'
    ]
  }
]

function Questionnaire() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [finished, setFinished] = useState(false)
  const [error, setError] = useState(false)

  const question = questions[currentQuestion]
  const currentAnswer = answers[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  function selectAnswer(option) {
    setError(false)

    setAnswers(previous => {
      if (question.multiple) {
        const selected = previous[currentQuestion] || []

        const updated = selected.includes(option)
          ? selected.filter(item => item !== option)
          : [...selected, option]

        return { ...previous, [currentQuestion]: updated }
      }

      return { ...previous, [currentQuestion]: option }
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
            {questions.map((item, index) => (
              <div className="profile-result" key={index}>
                <span>{item.question}</span>
                <strong>
                  {Array.isArray(answers[index])
                    ? answers[index].join(', ')
                    : answers[index]}
                </strong>
              </div>
            ))}
          </div>

          <button className="continue-button" onClick={restartQuestionnaire}>
            Start again →
          </button>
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
            {String(currentQuestion + 1).padStart(2, '0')} / 07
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

          {question.multiple && (
            <p className="selection-hint">SELECT ALL THAT APPLY</p>
          )}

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
            →
          </button>
        </footer>

      </div>
    </main>
  )
}

export default Questionnaire
