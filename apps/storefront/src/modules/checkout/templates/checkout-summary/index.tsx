import { Heading, Text } from "@modules/common/components/ui"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import { HttpTypes } from "@medusajs/types"

const CheckoutSummary = ({ cart }: { cart: HttpTypes.StoreCart }) => {
  return (
    <div className="sticky top-6 flex flex-col gap-y-6">
      <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
        <div className="space-y-4">
          <Heading level="h2" className="text-3xl-semi">
            Order summary
          </Heading>
          <Text className="text-ui-fg-muted max-w-[28rem]">
            Review your cart items, promotions, and totals before confirming your purchase.
          </Text>
        </div>

        <div className="mt-6 space-y-4">
          <div className="rounded-[28px] border border-gray-200 bg-[#f7f8fb] p-5">
            <CartTotals totals={cart} />
          </div>

          <div className="rounded-[28px] border border-gray-200 bg-[#f7f8fb] p-5">
            <ItemsPreviewTemplate cart={cart} />
          </div>

          <div className="rounded-[28px] border border-gray-200 bg-[#f7f8fb] p-5">
            <DiscountCode cart={cart} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutSummary
