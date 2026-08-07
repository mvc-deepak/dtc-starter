import { Metadata } from "next"

import OrderOverview from "@modules/account/components/order-overview"
import { notFound } from "next/navigation"
import { listOrders } from "@lib/data/orders"
import Divider from "@modules/common/components/divider"
import TransferRequestForm from "@modules/account/components/transfer-request-form"

export const metadata: Metadata = {
  title: "Orders",
  description: "Overview of your previous orders.",
}

export default async function Orders() {
  const orders = await listOrders()

  if (!orders) {
    notFound()
  }

  return (
    <div className="space-y-8" data-testid="orders-page-wrapper">
      <div className="rounded-[32px] border border-gray-200 bg-[#f8f9fb] p-8 shadow-sm">
        <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl-semi">Orders</h1>
            <p className="text-base-regular text-ui-fg-base mt-2">
              View your previous orders and their status. You can also create
              returns or exchanges for your orders if needed.
            </p>
          </div>
          <div className="rounded-[24px] bg-white border border-gray-200 p-4 text-sm font-semibold text-ui-fg-base shadow-sm">
            Manage recent orders, tracking, and transfer requests from here.
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
          <OrderOverview orders={orders} />
        </div>
        <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
          <TransferRequestForm />
        </div>
      </div>
    </div>
  )
}
