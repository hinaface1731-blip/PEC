'use client'

import {StructuredData} from './structured-data'
import { Header } from './header'
import { Footer } from './footer'
import { ReactNode } from 'react'

interface PageLayoutProps {
  children: ReactNode
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <StructuredData/>
      <Header />
      <main id="content" className="flex-1" tabIndex={-1}>{children}</main>
      <Footer />
    </div>
  )
}