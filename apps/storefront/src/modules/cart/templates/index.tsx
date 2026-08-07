import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import Divider from "@modules/common/components/divider"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  return (
    <div className="bg-[#f7f8fb] py-12 min-h-screen">
      <div className="content-container space-y-10" data-testid="cart-container">
        <div className="rounded-[32px] border border-gray-200 bg-white p-10 shadow-sm">
          <div className="flex flex-col gap-y-4">
            <span className="text-xs uppercase tracking-[0.24em] text-ui-fg-subtle">
              Shopping cart
            </span>
            <h1 className="text-4xl font-semibold text-ui-fg-base">Your cart</h1>
            <p className="max-w-2xl text-base text-ui-fg-muted">
              Review your items, apply discounts, and continue to checkout with confidence.
            </p>
          </div>
        </div>

        {cart?.items?.length ? (
          <div className="grid grid-cols-1 small:grid-cols-[1fr_420px] gap-8">
            <div className="flex flex-col gap-6">
              <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
                {!customer && (
                  <>
                    <SignInPrompt />
                    <Divider />
                  </>
                )}
                <ItemsTemplate cart={cart} />
              </div>
            </div>
            <div className="relative">
              <div className="sticky top-10 flex flex-col gap-6">
                {cart && cart.region && (
                  <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
                    <Summary cart={cart} />
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <EmptyCartMessage />
          </div>
        )}
      </div>
    </div>
  )
}

export default CartTemplate
