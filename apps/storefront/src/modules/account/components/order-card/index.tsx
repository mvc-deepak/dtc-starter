import { Button } from "@modules/common/components/ui"
import { useMemo } from "react"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  const numberOfProducts = useMemo(() => {
    return order.items?.length ?? 0
  }, [order])

  return (
    <div
      className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm"
      data-testid="order-card"
    >
      <div className="flex flex-col gap-y-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="uppercase text-small-semi tracking-[0.16em] text-ui-fg-subtle">
            Order #{order.display_id}
          </div>
          <div className="mt-2 text-lg-semi">
            {new Date(order.created_at).toDateString()}
          </div>
        </div>
        <div className="flex items-center gap-x-4 text-small-regular text-ui-fg-base">
          <span>{convertToLocale({ amount: order.total, currency_code: order.currency_code })}</span>
          <span className="text-ui-fg-subtle">•</span>
          <span>
            {numberOfLines} {numberOfLines > 1 ? "items" : "item"}
          </span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-6 sm:grid-cols-4">
        {order.items?.slice(0, 3).map((item) => (
          <div
            key={item.id}
            className="rounded-[20px] border border-gray-200 overflow-hidden bg-[#f7f8fb]"
            data-testid="order-item"
          >
            <Thumbnail thumbnail={item.thumbnail} images={[]} size="full" />
            <div className="px-3 py-2 text-sm text-ui-fg-base">
              <div className="font-semibold" data-testid="item-title">
                {item.title}
              </div>
              <div className="text-ui-fg-subtle">x{item.quantity}</div>
            </div>
          </div>
        ))}
        {numberOfProducts > 4 && (
          <div className="flex flex-col items-center justify-center rounded-[20px] border border-gray-200 bg-[#f7f8fb] p-4 text-center text-sm text-ui-fg-base">
            <span className="font-semibold">+{numberOfLines - 4}</span>
            <span>more</span>
          </div>
        )}
      </div>
      <div className="mt-6 flex justify-end">
        <LocalizedClientLink href={`/account/orders/details/${order.id}`}>
          <Button data-testid="order-details-link" variant="secondary">
            See details
          </Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default OrderCard
