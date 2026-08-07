import ChevronDown from "@modules/common/icons/chevron-down"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = ({ customer, orders }: OverviewProps) => {
  return (
    <div data-testid="overview-page-wrapper" className="space-y-8">
      <div className="rounded-[32px] border border-gray-200 bg-[#f8f9fb] p-8 shadow-sm">
        <div className="flex flex-col gap-y-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl-semi">Welcome back, {customer?.first_name}</h1>
            <p className="text-base-regular text-ui-fg-base mt-2">
              Your account dashboard gives you a quick view of your profile,
              saved addresses, and recent orders.
            </p>
          </div>
          <div className="rounded-[24px] border border-gray-200 bg-white p-5 shadow-sm">
            <span className="text-small-semi uppercase tracking-[0.16em] text-ui-fg-subtle">
              Signed in as
            </span>
            <p
              className="mt-2 text-base-semi break-all"
              data-testid="customer-email"
              data-value={customer?.email}
            >
              {customer?.email}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-large-semi mb-4">Profile completion</h2>
          <div className="flex items-end gap-x-3">
            <span
              className="text-5xl-semi leading-none"
              data-testid="customer-profile-completion"
              data-value={getProfileCompletion(customer)}
            >
              {getProfileCompletion(customer)}%
            </span>
            <span className="text-base-regular text-ui-fg-subtle uppercase">
              Completed
            </span>
          </div>
          <p className="mt-3 text-base-regular text-ui-fg-base">
            Complete your profile to make checkout faster and keep your
            information up to date.
          </p>
        </div>

        <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-large-semi mb-4">Saved addresses</h2>
          <div className="flex items-end gap-x-3">
            <span
              className="text-5xl-semi leading-none"
              data-testid="addresses-count"
              data-value={customer?.addresses?.length || 0}
            >
              {customer?.addresses?.length || 0}
            </span>
            <span className="text-base-regular text-ui-fg-subtle uppercase">
              Saved
            </span>
          </div>
          <p className="mt-3 text-base-regular text-ui-fg-base">
            Keep your shipping addresses ready for checkout with one click.
          </p>
        </div>
      </div>

      <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-large-semi">Recent orders</h2>
            <p className="text-base-regular text-ui-fg-base mt-1">
              Your most recent orders are listed here for easy review.
            </p>
          </div>
          <ChevronDown className="text-ui-fg-subtle" />
        </div>

        <ul className="flex flex-col gap-4" data-testid="orders-wrapper">
          {orders && orders.length > 0 ? (
            orders.slice(0, 5).map((order) => (
              <li
                key={order.id}
                data-testid="order-wrapper"
                data-value={order.id}
              >
                <LocalizedClientLink
                  href={`/account/orders/details/${order.id}`}
                  className="block rounded-[24px] border border-gray-200 bg-[#f7f8fb] p-5 transition-shadow hover:shadow-sm"
                >
                  <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr_0.8fr] text-small-regular text-ui-fg-base">
                    <div>
                      <span className="block text-xs uppercase tracking-[0.16em] text-ui-fg-subtle">
                        Date placed
                      </span>
                      <p className="mt-1 font-semibold" data-testid="order-created-date">
                        {new Date(order.created_at).toDateString()}
                      </p>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-[0.16em] text-ui-fg-subtle">
                        Order number
                      </span>
                      <p
                        className="mt-1 font-semibold"
                        data-testid="order-id"
                        data-value={order.display_id}
                      >
                        #{order.display_id}
                      </p>
                    </div>
                    <div>
                      <span className="block text-xs uppercase tracking-[0.16em] text-ui-fg-subtle">
                        Total amount
                      </span>
                      <p className="mt-1 font-semibold" data-testid="order-amount">
                        {convertToLocale({
                          amount: order.total,
                          currency_code: order.currency_code,
                        })}
                      </p>
                    </div>
                  </div>
                </LocalizedClientLink>
              </li>
            ))
          ) : (
            <div className="rounded-[24px] border border-gray-200 bg-[#f7f8fb] p-6 text-base-regular text-ui-fg-base">
              No recent orders
            </div>
          )}
        </ul>
      </div>
    </div>
  )
}

const getProfileCompletion = (customer: HttpTypes.StoreCustomer | null) => {
  let count = 0

  if (!customer) {
    return 0
  }

  if (customer.email) {
    count++
  }

  if (customer.first_name && customer.last_name) {
    count++
  }

  if (customer.phone) {
    count++
  }

  const billingAddress = customer.addresses?.find(
    (addr) => addr.is_default_billing
  )

  if (billingAddress) {
    count++
  }

  return (count / 4) * 100
}

export default Overview
