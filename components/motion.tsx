'use client'

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'

// One observer serves every revealed element on the page.
let observer: IntersectionObserver | undefined
const observe = (el: Element) => {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) continue
        e.target.setAttribute('data-reveal', 'in')
        observer!.unobserve(e.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
  )
  observer.observe(el)
  return () => observer!.unobserve(el)
}

/** Fades content up once as it enters the viewport. The motion itself is plain CSS. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'section' | 'article' | 'figure'
}) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => (ref.current ? observe(ref.current) : undefined), [])
  return (
    <Tag ref={ref as never} data-reveal="out" suppressHydrationWarning className={className} style={delay ? ({ '--delay': `${delay}ms` } as CSSProperties) : undefined}>
      {children}
    </Tag>
  )
}
