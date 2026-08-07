"use client"

import { Button, Heading, Text } from "@modules/common/components/ui"

import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="rounded-[32px] border border-gray-200 bg-white p-7 shadow-sm">
      <div className="mb-6">
        <div className="mb-4 inline-flex rounded-full bg-ui-interactive/10 px-4 py-2 text-sm font-semibold text-ui-interactive">
          Summary
        </div>
        <Heading level="h2" className="text-3xl leading-[3rem]">
          Order summary
        </Heading>
        <Text className="text-ui-fg-muted mt-3">
          Review the cart total, applied discounts, and delivery estimate before checkout.
        </Text>
      </div>

      <div className="space-y-5">
        <div className="rounded-[28px] bg-[#f7f8fb] p-5 border border-gray-200">
          <DiscountCode cart={cart} />
        </div>
        <div className="rounded-[28px] bg-[#f7f8fb] p-5 border border-gray-200">
          <CartTotals totals={cart} />
        </div>
      </div>

      <LocalizedClientLink
        href={`/checkout?step=${step}`}
        data-testid="checkout-button"
      >
        <Button className="w-full mt-6" size="large">
          Continue to checkout
        </Button>
      </LocalizedClientLink>
    </div>
  )
}

export default Summary
