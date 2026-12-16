'use client'

import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { primaryNav } from '@/lib/site'
import { cn } from '@/lib/utils'
import { TextSize } from './text-size'

export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className="sticky top-0 z-40 border-b bg-background"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
      suppressHydrationWarning={true}
    >
      <div className="grid h-20 grid-cols-[auto_1fr] lg:grid-cols-4" suppressHydrationWarning={true}>
        <div className="flex items-center px-6 lg:border-r lg:px-8">
          <Link
            href="/"
            aria-label="Arctech Info home"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/arctech-logo.svg"
              alt="Arctech Info"
              width={87}
              height={60}
              priority
              className="h-12 w-auto"
            />
          </Link>
        </div>

        <div className="flex items-stretch justify-end lg:col-span-3 xl:justify-between">
          <nav aria-label="Primary" className="hidden items-stretch px-4 xl:flex">
            {primaryNav.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'group relative flex items-center px-3.5 text-[0.9375rem] font-medium transition-colors',
                    active
                      ? 'text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-3.5 bottom-0 h-1 origin-left bg-accent transition-transform duration-200',
                      active
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100',
                    )}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-stretch">
            <TextSize />
            <Link
              href="/request-a-quote"
              onClick={() => setOpen(false)}
              className="hidden items-center gap-3 border-l bg-accent px-6 font-semibold text-accent-foreground transition-colors hover:bg-foreground hover:text-background sm:flex"
            >
              Start a project
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
              className="flex w-20 items-center justify-center border-l transition-colors hover:bg-muted xl:hidden"
            >
              {open ? (
                <X aria-hidden="true" className="size-6" />
              ) : (
                <Menu aria-hidden="true" className="size-6" />
              )}
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Primary"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t xl:hidden"
        >
          <div className="overflow-hidden">
            <ul className="-mb-px -mr-px grid sm:grid-cols-2">
              {primaryNav.map((link) => (
                <li key={link.href} className="flex">
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className="cell-link display flex flex-1 items-center justify-between gap-4 border-b border-r p-6 text-2xl"
                  >
                    {link.label}
                    <ArrowRight aria-hidden="true" className="size-5 shrink-0" />
                  </Link>
                </li>
              ))}
              <li className="flex sm:hidden">
                <Link
                  href="/request-a-quote"
                  onClick={() => setOpen(false)}
                  className="display flex flex-1 items-center justify-between gap-4 border-b border-r bg-accent p-6 text-2xl text-accent-foreground"
                >
                  Start a project
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  )
}
