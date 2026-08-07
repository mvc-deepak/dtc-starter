"use client"
import { setAddresses } from "@lib/data/cart"
import useToggleState from "@lib/hooks/use-toggle-state"
import compareAddresses from "@lib/util/compare-addresses"
import { CheckCircleSolid } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@modules/common/components/ui"
import Spinner from "@modules/common/icons/spinner"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useActionState } from "react"
import BillingAddress from "../billing_address"
import ErrorMessage from "../error-message"
import ShippingAddress from "../shipping-address"
import { SubmitButton } from "../submit-button"

const Addresses = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "address"

  const { state: sameAsBilling, toggle: toggleSameAsBilling } = useToggleState(
    cart?.shipping_address && cart?.billing_address
      ? compareAddresses(cart?.shipping_address, cart?.billing_address)
      : true
  )

  const handleEdit = () => {
    router.push(pathname + "?step=address")
  }

  const [message, formAction] = useActionState(setAddresses, null)

  return (
    <div className="rounded-[32px] border border-gray-200 bg-[#f7f8fb] p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="space-y-2">
          <Heading level="h2" className="text-3xl-regular">
            Shipping address
          </Heading>
          <Text className="text-base-regular text-ui-fg-muted max-w-xl">
            Add or confirm the address where you would like your order delivered.
          </Text>
        </div>

        {!isOpen && cart?.shipping_address && (
          <button
            onClick={handleEdit}
            className="text-ui-fg-interactive hover:text-ui-fg-interactive-hover text-sm-semi"
            data-testid="edit-address-button"
          >
            Edit details
          </button>
        )}
      </div>

      {isOpen ? (
        <form action={formAction}>
          <div className="space-y-8">
            <ShippingAddress
              customer={customer}
              checked={sameAsBilling}
              onChange={toggleSameAsBilling}
              cart={cart}
            />

            {!sameAsBilling && (
              <div className="space-y-4">
                <Heading level="h2" className="text-3xl-regular">
                  Billing address
                </Heading>
                <BillingAddress cart={cart} />
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <SubmitButton className="w-full sm:w-auto" data-testid="submit-address-button">
                Continue to delivery
              </SubmitButton>
              {message && (
                <Text className="text-sm text-red-700">{message}</Text>
              )}
            </div>
          </div>
        </form>
      ) : (
        <div className="grid gap-4 md:grid-cols-3">
          {cart && cart.shipping_address ? (
            <>
              <div className="rounded-[24px] border border-gray-200 bg-white p-5">
                <Text className="txt-medium-plus text-ui-fg-base mb-3">Shipping</Text>
                <Text className="txt-medium text-ui-fg-subtle">
                  {cart.shipping_address.first_name} {cart.shipping_address.last_name}
                </Text>
                <Text className="txt-medium text-ui-fg-subtle mt-2">
                  {cart.shipping_address.address_1} {cart.shipping_address.address_2}
                </Text>
                <Text className="txt-medium text-ui-fg-subtle">
                  {cart.shipping_address.postal_code}, {cart.shipping_address.city}
                </Text>
                <Text className="txt-medium text-ui-fg-subtle">
                  {cart.shipping_address.country_code?.toUpperCase()}
                </Text>
              </div>

              <div className="rounded-[24px] border border-gray-200 bg-white p-5">
                <Text className="txt-medium-plus text-ui-fg-base mb-3">Contact</Text>
                <Text className="txt-medium text-ui-fg-subtle">
                  {cart.shipping_address.phone}
                </Text>
                <Text className="txt-medium text-ui-fg-subtle mt-2">{cart.email}</Text>
              </div>

              <div className="rounded-[24px] border border-gray-200 bg-white p-5">
                <Text className="txt-medium-plus text-ui-fg-base mb-3">Billing</Text>
                {sameAsBilling ? (
                  <Text className="txt-medium text-ui-fg-subtle">
                    Billing and delivery address are the same.
                  </Text>
                ) : (
                  <>
                    <Text className="txt-medium text-ui-fg-subtle">
                      {cart.billing_address?.first_name} {cart.billing_address?.last_name}
                    </Text>
                    <Text className="txt-medium text-ui-fg-subtle mt-2">
                      {cart.billing_address?.address_1} {cart.billing_address?.address_2}
                    </Text>
                    <Text className="txt-medium text-ui-fg-subtle">
                      {cart.billing_address?.postal_code}, {cart.billing_address?.city}
                    </Text>
                    <Text className="txt-medium text-ui-fg-subtle">
                      {cart.billing_address?.country_code?.toUpperCase()}
                    </Text>
                  </>
                )}
              </div>
            </>
          ) : (
            <div className="col-span-full flex items-center justify-center py-12">
              <Spinner />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Addresses
