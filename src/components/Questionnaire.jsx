import { useReducer, useCallback } from 'react'
import { AnimatePresence, motion } from '../lib/motion'
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.mjs'
import ArrowRight from 'lucide-react/dist/esm/icons/arrow-right.mjs'
import Check from 'lucide-react/dist/esm/icons/check.mjs'
import X from 'lucide-react/dist/esm/icons/x.mjs'

// ─────────────────────────────────────────────────────────────────────────────
// STEP DEFINITIONS
// ─────────────────────────────────────────────────────────────────────────────

const STEPS = [
  {
    id: 'goals',
    type: 'multiselect',
    label: '01 — Health Goals',
    question: 'What are you looking to improve?',
    subtext: 'Select all that apply.',
    options: [
      { id: 'energy',    label: 'Energy & Vitality',       sub: 'Fight fatigue at its root' },
      { id: 'aging',     label: 'Slow Biological Aging',   sub: 'Cellular-level longevity' },
      { id: 'cognition', label: 'Cognitive Function',      sub: 'Clarity, focus, memory' },
      { id: 'muscle',    label: 'Lean Muscle',             sub: 'Body composition & strength' },
      { id: 'sleep',     label: 'Sleep Quality',           sub: 'Deeper, more restorative rest' },
      { id: 'hormones',  label: 'Hormone Optimisation',    sub: 'Balance from within' },
    ],
  },
  {
    id: 'symptoms',
    type: 'multiselect',
    label: '02 — Current Symptoms',
    question: 'What are you experiencing right now?',
    subtext: 'Select everything that feels familiar.',
    options: [
      { id: 'fatigue',    label: 'Chronic Fatigue',         sub: 'Tired even after sleeping' },
      { id: 'brainfog',   label: 'Brain Fog',               sub: 'Hard to focus or concentrate' },
      { id: 'weight',     label: 'Stubborn Weight Gain',    sub: 'Diet & exercise not working' },
      { id: 'libido',     label: 'Low Libido',              sub: 'Reduced drive or interest' },
      { id: 'mood',       label: 'Mood Changes',            sub: 'Irritability, low motivation' },
      { id: 'joints',     label: 'Joint Pain',              sub: 'Inflammation or discomfort' },
      { id: 'none',       label: 'None of These',           sub: 'Looking to optimise proactively' },
    ],
  },
  {
    id: 'age',
    type: 'single-select',
    label: '03 — Age Range',
    question: 'How old are you?',
    subtext: 'Protocols are calibrated to your decade.',
    options: [
      { id: '25-34', label: '25 – 34' },
      { id: '35-44', label: '35 – 44' },
      { id: '45-54', label: '45 – 54' },
      { id: '55-64', label: '55 – 64' },
      { id: '65+',   label: '65+' },
    ],
  },
  {
    id: 'sex',
    type: 'single-select',
    label: '04 — Biological Sex',
    question: 'What is your biological sex?',
    subtext: 'This helps us calibrate hormone and metabolic baselines.',
    options: [
      { id: 'male',   label: 'Male' },
      { id: 'female', label: 'Female' },
      { id: 'other',  label: 'Prefer not to say' },
    ],
  },
  {
    id: 'history',
    type: 'medical',
    label: '05 — Medical History',
    question: 'Do any of these apply to you?',
    subtext: 'Your physician needs this to prescribe safely.',
    options: [
      { id: 'diabetes',  label: 'Diabetes or pre-diabetes' },
      { id: 'cardio',    label: 'Cardiovascular disease' },
      { id: 'bp',        label: 'High blood pressure' },
      { id: 'thyroid',   label: 'Thyroid disorder' },
      { id: 'liver',     label: 'Liver or kidney disease' },
      { id: 'none',      label: 'None of the above' },
    ],
    extras: [
      {
        id: 'meds',
        question: 'Are you currently taking prescription medications?',
        options: ['Yes', 'No'],
      },
    ],
  },
  {
    id: 'contact',
    type: 'contact',
    label: '06 — Your Information',
    question: 'Where should we send your protocol?',
    subtext: 'Your information is private and never sold.',
  },
]

const TOTAL_STEPS = STEPS.length + 1  // +1 for confirmation

// ─────────────────────────────────────────────────────────────────────────────
// STATE — useReducer
// ─────────────────────────────────────────────────────────────────────────────

const initialState = {
  step: 0,          // 0–6 (0..STEPS.length = confirm)
  direction: 1,     // 1 = forward, -1 = backward (drives slide direction)
  answers: {
    goals:    [],
    symptoms: [],
    age:      null,
    sex:      null,
    history:  [],
    meds:     null,
    contact: { firstName: '', lastName: '', email: '', phone: '' },
  },
}

function reducer(state, action) {
  switch (action.type) {
    case 'NEXT':
      return { ...state, step: state.step + 1, direction: 1 }
    case 'BACK':
      return { ...state, step: Math.max(0, state.step - 1), direction: -1 }
    case 'TOGGLE_MULTI': {
      const { field, id } = action
      const current = state.answers[field]
      const isExclusive = id === 'none'
      let next
      if (isExclusive) {
        next = current.includes('none') ? [] : ['none']
      } else {
        next = current.includes(id)
          ? current.filter(v => v !== id)
          : [...current.filter(v => v !== 'none'), id]
      }
      return { ...state, answers: { ...state.answers, [field]: next } }
    }
    case 'SET_SINGLE':
      return { ...state, answers: { ...state.answers, [action.field]: action.value } }
    case 'SET_CONTACT':
      return {
        ...state,
        answers: {
          ...state.answers,
          contact: { ...state.answers.contact, [action.field]: action.value },
        },
      }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// ANIMATION VARIANTS
// ─────────────────────────────────────────────────────────────────────────────

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    transition: { duration: 0.3, ease: [0.55, 0, 1, 0.45] },
  }),
}

const overlayVariants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
  exit:   { opacity: 0, transition: { duration: 0.3,  ease: 'easeIn'  } },
}

const panelVariants = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.05 } },
  exit:   { opacity: 0, y: 16, transition: { duration: 0.3 } },
}

// ─────────────────────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

/** Multi-select grid (goals, symptoms) */
function MultiSelectStep({ step, answers, dispatch }) {
  const selected = answers[step.id] || []
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: 12,
        marginTop: 32,
      }}
    >
      {step.options.map((opt) => {
        const isSelected = selected.includes(opt.id)
        return (
          <button
            key={opt.id}
            onClick={() => dispatch({ type: 'TOGGLE_MULTI', field: step.id, id: opt.id })}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 6,
              padding: '20px 20px',
              background: isSelected ? 'rgba(248,246,242,0.06)' : 'transparent',
              border: `1px solid ${isSelected ? 'var(--color-white)' : 'var(--color-gray-dark)'}`,
              borderRadius: 2,
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'border-color 0.2s ease, background 0.2s ease',
            }}
            onMouseEnter={e => {
              if (!isSelected) e.currentTarget.style.borderColor = 'var(--color-gray-mid)'
            }}
            onMouseLeave={e => {
              if (!isSelected) e.currentTarget.style.borderColor = 'var(--color-gray-dark)'
            }}
          >
            {/* Check indicator */}
            <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              <span
                className="font-body"
                style={{
                  fontSize: 14,
                  fontWeight: 400,
                  color: isSelected ? 'var(--color-white)' : 'var(--color-gray-mid)',
                  letterSpacing: '0.01em',
                  transition: 'color 0.2s ease',
                }}
              >
                {opt.label}
              </span>
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 2,
                  border: `1px solid ${isSelected ? 'var(--color-white)' : 'var(--color-gray-dark)'}`,
                  background: isSelected ? 'var(--color-white)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.2s ease',
                }}
              >
                {isSelected && <Check size={10} color="var(--color-black)" strokeWidth={2.5} />}
              </div>
            </div>
            {opt.sub && (
              <span
                className="font-mono"
                style={{
                  fontSize: 10,
                  letterSpacing: '0.1em',
                  color: 'var(--color-gray-dark)',
                  textTransform: 'uppercase',
                }}
              >
                {opt.sub}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}

/** Single-select large buttons (age, sex) */
function SingleSelectStep({ step, answers, dispatch }) {
  const selected = answers[step.id]
  const isWide = step.options.length <= 3

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 12,
        marginTop: 32,
      }}
    >
      {step.options.map((opt) => {
        const isSelected = selected === opt.id
        return (
          <button
            key={opt.id}
            onClick={() => dispatch({ type: 'SET_SINGLE', field: step.id, value: opt.id })}
            style={{
              flex: isWide ? '1 1 180px' : '0 0 auto',
              padding: isWide ? '24px 32px' : '18px 28px',
              background: isSelected ? 'var(--color-white)' : 'transparent',
              border: `1px solid ${isSelected ? 'var(--color-white)' : 'var(--color-gray-dark)'}`,
              borderRadius: 2,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => {
              if (!isSelected) e.currentTarget.style.borderColor = 'var(--color-gray-mid)'
            }}
            onMouseLeave={e => {
              if (!isSelected) e.currentTarget.style.borderColor = 'var(--color-gray-dark)'
            }}
          >
            <span
              className="font-display"
              style={{
                fontSize: isWide ? 28 : 20,
                fontWeight: 300,
                color: isSelected ? 'var(--color-black)' : 'var(--color-white)',
                letterSpacing: '-0.01em',
                display: 'block',
                transition: 'color 0.2s ease',
              }}
            >
              {opt.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/** Medical history — checklist + extra yes/no */
function MedicalStep({ step, answers, dispatch }) {
  const selected = answers.history || []
  const meds = answers.meds

  return (
    <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Conditions checklist */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {step.options.map((opt) => {
          const isSelected = selected.includes(opt.id)
          const isExclusive = opt.id === 'none'
          return (
            <button
              key={opt.id}
              onClick={() => dispatch({ type: 'TOGGLE_MULTI', field: 'history', id: opt.id })}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '16px 20px',
                background: isSelected ? 'rgba(248,246,242,0.05)' : 'transparent',
                border: `1px solid ${isSelected ? 'var(--color-white)' : 'var(--color-gray-dark)'}`,
                borderRadius: 2,
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                if (!isSelected) e.currentTarget.style.borderColor = 'var(--color-gray-mid)'
              }}
              onMouseLeave={e => {
                if (!isSelected) e.currentTarget.style.borderColor = 'var(--color-gray-dark)'
              }}
            >
              <div
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: 2,
                  border: `1px solid ${isSelected ? 'var(--color-white)' : 'var(--color-gray-dark)'}`,
                  background: isSelected ? 'var(--color-white)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.2s ease',
                }}
              >
                {isSelected && <Check size={10} color="var(--color-black)" strokeWidth={2.5} />}
              </div>
              <span
                className="font-body"
                style={{
                  fontSize: 14,
                  fontWeight: 300,
                  color: isSelected ? 'var(--color-white)' : 'var(--color-gray-mid)',
                  transition: 'color 0.2s ease',
                }}
              >
                {opt.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Extra: Medications yes/no */}
      {step.extras?.map((extra) => (
        <div key={extra.id} style={{ borderTop: '1px solid var(--color-gray-dark)', paddingTop: 20 }}>
          <p
            className="font-body"
            style={{ fontSize: 14, fontWeight: 300, color: 'var(--color-gray-mid)', marginBottom: 12 }}
          >
            {extra.question}
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            {extra.options.map((opt) => {
              const isSelected = meds === opt
              return (
                <button
                  key={opt}
                  onClick={() => dispatch({ type: 'SET_SINGLE', field: 'meds', value: opt })}
                  style={{
                    padding: '12px 28px',
                    background: isSelected ? 'var(--color-white)' : 'transparent',
                    border: `1px solid ${isSelected ? 'var(--color-white)' : 'var(--color-gray-dark)'}`,
                    borderRadius: 2,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span
                    className="font-body"
                    style={{
                      fontSize: 13,
                      fontWeight: 400,
                      color: isSelected ? 'var(--color-black)' : 'var(--color-gray-mid)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {opt}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Contact info — text inputs */
function ContactStep({ answers, dispatch }) {
  const { firstName, lastName, email, phone } = answers.contact

  const inputStyle = {
    width: '100%',
    padding: '16px 0',
    background: 'transparent',
    border: 'none',
    borderBottom: '1px solid var(--color-gray-dark)',
    borderRadius: 0,
    color: 'var(--color-white)',
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    fontSize: 16,
    outline: 'none',
    transition: 'border-color 0.2s ease',
  }

  const labelStyle = {
    fontFamily: 'var(--font-mono)',
    fontSize: 10,
    letterSpacing: '0.14em',
    textTransform: 'uppercase',
    color: 'var(--color-gray-mid)',
    display: 'block',
    marginBottom: 4,
  }

  const handleFocus = (e) => { e.target.style.borderBottomColor = 'var(--color-white)' }
  const handleBlur  = (e) => { e.target.style.borderBottomColor = 'var(--color-gray-dark)' }

  return (
    <div
      style={{
        marginTop: 40,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '28px 32px',
      }}
    >
      {/* First Name */}
      <div>
        <label style={labelStyle} htmlFor="q-first">First Name</label>
        <input
          id="q-first"
          type="text"
          value={firstName}
          placeholder="—"
          onChange={e => dispatch({ type: 'SET_CONTACT', field: 'firstName', value: e.target.value })}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={inputStyle}
          autoComplete="given-name"
        />
      </div>
      {/* Last Name */}
      <div>
        <label style={labelStyle} htmlFor="q-last">Last Name</label>
        <input
          id="q-last"
          type="text"
          value={lastName}
          placeholder="—"
          onChange={e => dispatch({ type: 'SET_CONTACT', field: 'lastName', value: e.target.value })}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={inputStyle}
          autoComplete="family-name"
        />
      </div>
      {/* Email — full width */}
      <div style={{ gridColumn: '1 / -1' }}>
        <label style={labelStyle} htmlFor="q-email">Email Address</label>
        <input
          id="q-email"
          type="email"
          value={email}
          placeholder="—"
          onChange={e => dispatch({ type: 'SET_CONTACT', field: 'email', value: e.target.value })}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={inputStyle}
          autoComplete="email"
        />
      </div>
      {/* Phone — full width, optional */}
      <div style={{ gridColumn: '1 / -1' }}>
        <label style={labelStyle} htmlFor="q-phone">
          Phone&nbsp;
          <span style={{ color: 'var(--color-gray-dark)', fontSize: 9 }}>(optional)</span>
        </label>
        <input
          id="q-phone"
          type="tel"
          value={phone}
          placeholder="—"
          onChange={e => dispatch({ type: 'SET_CONTACT', field: 'phone', value: e.target.value })}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={inputStyle}
          autoComplete="tel"
        />
      </div>

      {/* Privacy note */}
      <p
        style={{
          gridColumn: '1 / -1',
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          letterSpacing: '0.1em',
          color: 'var(--color-gray-dark)',
          textTransform: 'uppercase',
          marginTop: 4,
        }}
      >
        Your data is encrypted and never sold. HIPAA-conscious handling.
      </p>
    </div>
  )
}

/** Confirmation screen */
function ConfirmationStep({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ textAlign: 'center', padding: '60px 0' }}
    >
      {/* Animated checkmark ring */}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        style={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          border: '1px solid var(--color-longevity)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 40px',
        }}
      >
        <Check size={28} color="var(--color-longevity)" strokeWidth={1.5} />
      </motion.div>

      <p className="label-mono" style={{ color: 'var(--color-longevity)', marginBottom: 20 }}>
        Protocol Assessment Complete
      </p>

      <h2
        className="font-display text-white"
        style={{
          fontSize: 'clamp(36px, 5vw, 60px)',
          fontWeight: 300,
          letterSpacing: '-0.02em',
          lineHeight: 1.05,
          marginBottom: 24,
        }}
      >
        Your protocol is
        <br />
        <em style={{ fontStyle: 'italic' }}>being prepared.</em>
      </h2>

      <p
        className="font-body"
        style={{
          fontSize: 15,
          fontWeight: 300,
          color: 'var(--color-gray-mid)',
          maxWidth: 440,
          margin: '0 auto 48px',
          lineHeight: 1.7,
        }}
      >
        A licensed physician will review your intake within 24 hours.
        You'll receive your personalised longevity protocol by email — including
        your first free lab requisition.
      </p>

      <button className="btn-outline" onClick={onClose} style={{ padding: '14px 36px' }}>
        <span>Return to Super Day</span>
      </button>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// VALIDATION — is the current step answerable enough to continue?
// ─────────────────────────────────────────────────────────────────────────────

function canContinue(step, stepIndex, answers) {
  if (stepIndex >= STEPS.length) return true // confirmation screen
  switch (step.id) {
    case 'goals':    return (answers.goals    || []).length > 0
    case 'symptoms': return (answers.symptoms || []).length > 0
    case 'age':      return !!answers.age
    case 'sex':      return !!answers.sex
    case 'history':  return (answers.history  || []).length > 0 && answers.meds !== null
    case 'contact':  return (
      answers.contact.firstName.trim().length > 0 &&
      answers.contact.lastName.trim().length > 0 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.contact.email)
    )
    default:         return true
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Questionnaire — full-screen dark overlay modal.
 * Triggered by hero CTA. 6 steps + confirmation.
 *
 * @param {{ isOpen: boolean, onClose: () => void }} props
 */
export default function Questionnaire({ isOpen, onClose }) {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { step, direction, answers } = state

  const isConfirmation = step >= STEPS.length
  const currentStep   = STEPS[step] ?? null
  const progressPct   = isConfirmation ? 100 : Math.round((step / STEPS.length) * 100)
  const canGoNext     = canContinue(currentStep, step, answers)

  const handleClose = useCallback(() => {
    onClose()
    // Reset after exit animation
    setTimeout(() => dispatch({ type: 'RESET' }), 400)
  }, [onClose])

  const handleNext = () => {
    if (!canGoNext) return
    dispatch({ type: 'NEXT' })
  }

  const handleBack = () => dispatch({ type: 'BACK' })

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="questionnaire-overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          className="grain"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'var(--color-black)',
            zIndex: 200,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* ── Progress bar ──────────────────────────────────────────── */}
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              height: 2,
              backgroundColor: 'var(--color-gray-dark)',
              zIndex: 10,
            }}
          >
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{
                height: '100%',
                backgroundColor: 'var(--color-longevity)',
              }}
            />
          </div>

          {/* ── Top bar: step counter + close ─────────────────────────── */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '24px 32px 0',
              flexShrink: 0,
            }}
          >
            <span
              className="label-mono"
              style={{ color: 'var(--color-gray-dark)' }}
            >
              {isConfirmation
                ? 'Complete'
                : `Step ${step + 1} of ${STEPS.length}`}
            </span>

            <button
              onClick={handleClose}
              aria-label="Close questionnaire"
              style={{
                background: 'none',
                border: '1px solid var(--color-gray-dark)',
                borderRadius: 2,
                width: 36,
                height: 36,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--color-gray-mid)',
                transition: 'border-color 0.2s ease, color 0.2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--color-white)'
                e.currentTarget.style.color = 'var(--color-white)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--color-gray-dark)'
                e.currentTarget.style.color = 'var(--color-gray-mid)'
              }}
            >
              <X size={14} strokeWidth={1.5} />
            </button>
          </div>

          {/* ── Main content area ─────────────────────────────────────── */}
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '40px 32px 120px',
              maxWidth: 760,
              width: '100%',
              margin: '0 auto',
              position: 'relative',
            }}
          >
            <AnimatePresence mode="wait" custom={direction}>
              {isConfirmation ? (
                <motion.div key="confirmation">
                  <ConfirmationStep onClose={handleClose} />
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  {/* Step label */}
                  <p
                    className="label-mono"
                    style={{ color: 'var(--color-longevity)', marginBottom: 16 }}
                  >
                    {currentStep.label}
                  </p>

                  {/* Question */}
                  <h2
                    className="font-display text-white"
                    style={{
                      fontSize: 'clamp(32px, 4.5vw, 52px)',
                      fontWeight: 300,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.05,
                      marginBottom: 8,
                    }}
                  >
                    {currentStep.question}
                  </h2>

                  {/* Subtext */}
                  {currentStep.subtext && (
                    <p
                      className="font-body"
                      style={{
                        fontSize: 14,
                        fontWeight: 300,
                        color: 'var(--color-gray-mid)',
                        marginBottom: 0,
                      }}
                    >
                      {currentStep.subtext}
                    </p>
                  )}

                  {/* Step content by type */}
                  {currentStep.type === 'multiselect' && (
                    <MultiSelectStep step={currentStep} answers={answers} dispatch={dispatch} />
                  )}
                  {currentStep.type === 'single-select' && (
                    <SingleSelectStep step={currentStep} answers={answers} dispatch={dispatch} />
                  )}
                  {currentStep.type === 'medical' && (
                    <MedicalStep step={currentStep} answers={answers} dispatch={dispatch} />
                  )}
                  {currentStep.type === 'contact' && (
                    <ContactStep answers={answers} dispatch={dispatch} />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Fixed bottom nav ──────────────────────────────────────── */}
          {!isConfirmation && (
            <motion.div
              variants={panelVariants}
              initial="hidden"
              animate="show"
              style={{
                position: 'fixed',
                bottom: 0,
                left: 0,
                right: 0,
                borderTop: '1px solid var(--color-gray-dark)',
                backgroundColor: 'var(--color-black)',
                padding: '20px 32px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                zIndex: 10,
              }}
            >
              {/* Back button */}
              <button
                onClick={handleBack}
                disabled={step === 0}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: 'none',
                  border: 'none',
                  cursor: step === 0 ? 'default' : 'pointer',
                  color: step === 0 ? 'var(--color-gray-dark)' : 'var(--color-gray-mid)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  transition: 'color 0.2s ease',
                  padding: 0,
                }}
                onMouseEnter={e => { if (step > 0) e.currentTarget.style.color = 'var(--color-white)' }}
                onMouseLeave={e => { if (step > 0) e.currentTarget.style.color = 'var(--color-gray-mid)' }}
              >
                <ArrowLeft size={14} strokeWidth={1.5} />
                Back
              </button>

              {/* Step dots */}
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                {STEPS.map((_, i) => (
                  <div
                    key={i}
                    style={{
                      width: i === step ? 20 : 4,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: i === step
                        ? 'var(--color-white)'
                        : i < step
                          ? 'var(--color-gray-mid)'
                          : 'var(--color-gray-dark)',
                      transition: 'width 0.3s ease, background-color 0.3s ease',
                    }}
                  />
                ))}
              </div>

              {/* Continue button */}
              <button
                onClick={handleNext}
                disabled={!canGoNext}
                className="btn-outline"
                style={{
                  padding: '12px 28px',
                  opacity: canGoNext ? 1 : 0.35,
                  cursor: canGoNext ? 'pointer' : 'not-allowed',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <span>
                  {step === STEPS.length - 1 ? 'Submit' : 'Continue'}
                </span>
                <ArrowRight size={14} strokeWidth={1.5} style={{ position: 'relative', zIndex: 1 }} />
              </button>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
