import { Suspense } from "react"

import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { listRegions } from "@lib/data/regions"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const [regions, locales, currentLocale] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
  ])

  return (
    <div className="sticky top-0 inset-x-0 z-50 group">
      <header className="relative h-24 border-b border-gray-200 bg-white/90 backdrop-blur-xl shadow-sm">
        <nav className="content-container flex h-full items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <SideMenu regions={regions} locales={locales} currentLocale={currentLocale} />
            <LocalizedClientLink
              href="/"
              className="text-2xl font-semibold tracking-[0.16em] uppercase text-ui-fg-base hover:text-ui-interactive"
              data-testid="nav-store-link"
            >
              Medusa Store
            </LocalizedClientLink>
          </div>

          <div className="hidden small:flex items-center gap-3">
            <LocalizedClientLink
              className="rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-ui-fg-muted transition hover:bg-ui-interactive/10 hover:text-ui-interactive"
              href="/store"
            >
              Store
            </LocalizedClientLink>
            <LocalizedClientLink
              className="rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-ui-fg-muted transition hover:bg-ui-interactive/10 hover:text-ui-interactive"
              href="/account"
              data-testid="nav-account-link"
            >
              Account
            </LocalizedClientLink>
          </div>

          <div className="flex items-center gap-4 justify-end">
            <Suspense
              fallback={
                <LocalizedClientLink
                  className="inline-flex items-center gap-2 rounded-full bg-ui-interactive px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-ui-interactive-hover"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
          </div>
        </nav>
      </header>
    </div>
  )
}
