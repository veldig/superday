import { Fragment, createElement, forwardRef } from 'react'

const motionPropNames = new Set([
  'animate',
  'custom',
  'exit',
  'initial',
  'layout',
  'transition',
  'variants',
  'viewport',
  'whileHover',
  'whileInView',
  'whileTap',
])

const components = new Map()

function stripMotionProps(props) {
  const next = {}

  for (const [key, value] of Object.entries(props)) {
    if (!motionPropNames.has(key)) {
      next[key] = value
    }
  }

  return next
}

export const motion = new Proxy({}, {
  get(_target, tag) {
    if (!components.has(tag)) {
      components.set(tag, forwardRef(function MotionElement(props, ref) {
        return createElement(tag, { ...stripMotionProps(props), ref })
      }))
    }

    return components.get(tag)
  },
})

export function AnimatePresence({ children }) {
  return createElement(Fragment, null, children)
}
