"use client"

import { XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import OrderSummary from "@modules/order/components/order-summary"
import ShippingDetails from "@modules/order/components/shipping-details"
import React from "react"

type OrderDetailsTemplateProps = {
  order: HttpTypes.StoreOrder
}

const OrderDetailsTemplate: React.FC<OrderDetailsTemplateProps> = ({
  order,
}) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-3xl-semi">Order details</h1>
        <LocalizedClientLink
          href="/account/orders"
          className="flex gap-2 items-center text-ui-fg-subtle hover:text-ui-fg-base"
          data-testid="back-to-overview-button"
        >
          <XMark /> Back to overview
        </LocalizedClientLink>
      </div>
      <div className="rounded-[32px] border border-gray-200 bg-[#f8f9fb] p-8 shadow-sm">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm">
            <OrderDetails order={order} showStatus />
          </div>
          <div className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm">
            <Items order={order} />
          </div>
          <div className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm">
            <ShippingDetails order={order} />
          </div>
          <div className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm">
            <OrderSummary order={order} />
          </div>
          <div className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm">
            <Help />
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailsTemplate
