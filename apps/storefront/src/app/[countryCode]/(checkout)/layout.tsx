import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import MedusaCTA from "@modules/layout/components/medusa-cta"

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="w-full bg-[#eef4ff] relative small:min-h-screen">
      <div className="bg-white/95 border-b border-gray-200 shadow-sm">
        <nav className="content-container mx-auto flex h-20 items-center justify-between gap-x-6">
          <LocalizedClientLink
            href="/cart"
            className="inline-flex items-center gap-x-2 rounded-full border border-gray-200 bg-white px-4 py-3 text-sm font-semibold uppercase text-ui-fg-base transition hover:border-ui-interactive hover:text-ui-interactive"
            data-testid="back-to-cart-link"
          >
            <ChevronDown className="rotate-90" size={16} />
            <span className="hidden small:block">Back to cart</span>
            <span className="block small:hidden">Back</span>
          </LocalizedClientLink>

          <LocalizedClientLink
            href="/"
            className="text-2xl font-semibold tracking-[0.16em] uppercase text-ui-fg-base"
            data-testid="store-link"
          >
            Medusa Store
          </LocalizedClientLink>

          <div className="flex items-center gap-x-4">
            <MedusaCTA />
          </div>
        </nav>
      </div>
      <div className="relative py-12" data-testid="checkout-container">
        {children}
      </div>
      <div className="py-6 w-full flex items-center justify-center bg-[#f8fbff]">
        <MedusaCTA />
      </div>
    </div>
  )
}
