import { Metadata } from "next"

import ProfilePhone from "@modules/account//components/profile-phone"
import ProfileBillingAddress from "@modules/account/components/profile-billing-address"
import ProfileEmail from "@modules/account/components/profile-email"
import ProfileName from "@modules/account/components/profile-name"
import { notFound } from "next/navigation"
import { listRegions } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"

export const metadata: Metadata = {
  title: "Profile",
  description: "View and edit your Medusa Store profile.",
}

export default async function Profile() {
  const customer = await retrieveCustomer()
  const regions = await listRegions()

  if (!customer || !regions) {
    notFound()
  }

  return (
    <div className="space-y-8" data-testid="profile-page-wrapper">
      <div className="rounded-[32px] border border-gray-200 bg-[#f8f9fb] p-8 shadow-sm">
        <div className="flex flex-col gap-y-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl-semi">Profile</h1>
            <p className="text-base-regular text-ui-fg-base mt-2">
              View and update your profile information, including your name,
              email, and phone number. You can also update your billing address.
            </p>
          </div>
          <div className="rounded-[24px] bg-white border border-gray-200 p-4 text-sm font-semibold text-ui-fg-base shadow-sm">
            Keep your account information current for a faster checkout experience.
          </div>
        </div>
      </div>

      <div className="space-y-8 rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
        <ProfileName customer={customer} />
        <Divider />
        <ProfileEmail customer={customer} />
        <Divider />
        <ProfilePhone customer={customer} />
        <Divider />
        {/* <ProfilePassword customer={customer} />
        <Divider /> */}
        <ProfileBillingAddress customer={customer} regions={regions} />
      </div>
    </div>
  )
}

const Divider = () => {
  return <div className="w-full h-px bg-gray-200" />
}
