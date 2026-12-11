import type React from 'react'

import Link from 'next/link'

type Props = {
  href: string
  children: React.ReactNode
  isATag?: boolean
  download?: string
}

const BUTTON_CLASS = 'btn btn-primary btn-outline'

export const MoreLink = (props: Props) => {
  return (
    <div className="lg:mt-16 mt-10 flex justify-center">
      {props.isATag ? (
        <a
          href={props.href}
          className={BUTTON_CLASS}
          download={props.download}
          target="_blank"
          rel="noopener noreferrer"
        >
          {props.children}
          <span className="h-4 w-4 i-ion-open-outline"></span>
        </a>
      ) : (
        <Link href={props.href} className={BUTTON_CLASS}>
          {props.children}
        </Link>
      )}
    </div>
  )
}
