import { Metadata } from "next"
import { notFound } from "next/navigation"

import AddressBook from "@modules/account/components/address-book"

import { getRegion } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"

export const metadata: Metadata = {
  title: "Addresses",
  description: "View your addresses",
}

export default async function Addresses(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params
  const customer = await retrieveCustomer()
  const region = await getRegion(countryCode)

  if (!customer || !region) {
    notFound()
  }

  return (
    <div className="space-y-8" data-testid="addresses-page-wrapper">
      <div className="rounded-[32px] border border-gray-200 bg-[#f8f9fb] p-8 shadow-sm">
        <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl-semi">Shipping Addresses</h1>
            <p className="text-base-regular text-ui-fg-base mt-2">
              View and update your shipping addresses. Saving addresses makes
              checkout faster and easier.
            </p>
          </div>
          <div className="rounded-[24px] bg-white border border-gray-200 p-4 text-sm font-semibold text-ui-fg-base shadow-sm">
            Add or edit your shipping addresses in one place.
          </div>
        </div>
      </div>
      <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
        <AddressBook customer={customer} region={region} />
      </div>
    </div>
  )
}
