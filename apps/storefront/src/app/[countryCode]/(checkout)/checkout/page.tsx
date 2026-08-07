import { retrieveCart } from "@lib/data/cart"
import { retrieveCustomer } from "@lib/data/customer"
import PaymentWrapper from "@modules/checkout/components/payment-wrapper"
import CheckoutForm from "@modules/checkout/templates/checkout-form"
import CheckoutSummary from "@modules/checkout/templates/checkout-summary"
import { Metadata } from "next"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Checkout",
}

export default async function Checkout() {
  const cart = await retrieveCart()

  if (!cart) {
    return notFound()
  }

  const customer = await retrieveCustomer()

  return (
    <div className="bg-[#eef4ff] min-h-screen py-16">
      <div className="content-container grid grid-cols-1 gap-y-8 lg:grid-cols-[1.45fr_0.95fr] xl:gap-x-10">
        <div className="space-y-8">
          <div className="rounded-[36px] border border-gray-200 bg-white p-10 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
            <div className="space-y-4 pb-6 border-b border-gray-200">
              <p className="text-xs uppercase tracking-[0.24em] text-ui-fg-muted">
                Secure checkout
              </p>
              <h1 className="text-4xl font-semibold text-ui-fg-base">Complete your order</h1>
              <p className="max-w-2xl text-base leading-7 text-ui-fg-muted">
                Review your shipping, payment, and delivery options in one smooth flow.
              </p>
            </div>
            <div className="mt-10">
              <PaymentWrapper cart={cart}>
                <CheckoutForm cart={cart} customer={customer} />
              </PaymentWrapper>
            </div>
          </div>
        </div>

        <div className="sticky top-6">
          <CheckoutSummary cart={cart} />
        </div>
      </div>
    </div>
  )
}
