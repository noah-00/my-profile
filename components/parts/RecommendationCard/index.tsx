'use client'

import { useEffect, useRef, useState } from 'react'

type Props = {
  name: string
  initials?: string
  role: string
  company: string
  text: string
  note?: string
  showMoreLabel: string
  showLessLabel: string
}

export const RecommendationCard = (props: Props) => {
  const initials =
    props.initials ??
    props.name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
  const textRef = useRef<HTMLParagraphElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isClamped, setIsClamped] = useState(false)

  useEffect(() => {
    const el = textRef.current
    if (el) setIsClamped(el.scrollHeight > el.clientHeight + 1)
  }, [props.text])

  return (
    <figure className="flex flex-col rounded-xl border border-base-content/10 bg-base-200/40 p-6 md:p-8">
      <figcaption className="flex items-center gap-4 border-b border-base-content/10 pb-4">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-base-content/10">
          <span className="i-ion-person absolute -bottom-2 -right-3 text-[3rem] opacity-25" />
          <span className="absolute inset-y-0 left-2 flex items-center text-lg font-bold leading-none text-primary">
            {initials}
          </span>
        </div>
        <div>
          <div className="font-bold">{props.name}</div>
          <div className="text-sm opacity-70">{props.role}</div>
          <div className="text-sm opacity-70">{props.company}</div>
        </div>
      </figcaption>
      <blockquote className="mt-4">
        <p
          ref={textRef}
          className={`whitespace-pre-line leading-relaxed ${isOpen ? '' : 'line-clamp-5'}`}
        >
          {props.text}
        </p>
        {props.note && <p className="mt-2 text-xs opacity-50">{props.note}</p>}
      </blockquote>
      {(isClamped || isOpen) && (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="mt-4 self-end text-sm font-semibold text-primary hover:underline underline-offset-4"
        >
          {isOpen ? props.showLessLabel : props.showMoreLabel}
        </button>
      )}
    </figure>
  )
}
