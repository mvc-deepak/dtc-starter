import React from "react"

import UnderlineLink from "@modules/common/components/interactive-link"

import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  return (
    <div className="bg-[#eef4ff] min-h-screen py-16" data-testid="account-page">
      <div className="content-container mx-auto max-w-6xl space-y-10">
        <div className="rounded-[36px] border border-gray-200 bg-white p-12 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <div className="flex flex-col gap-4 text-center small:text-left">
            <h1 className="text-5xl font-semibold text-ui-fg-base">Account dashboard</h1>
            <p className="mx-auto mt-2 max-w-3xl text-base leading-7 text-ui-fg-muted small:mx-0">
              Manage your orders, addresses, account settings, and personal profile in one place.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[320px_1fr]">
          <aside>
            {customer && (
              <div className="rounded-[36px] border border-gray-200 bg-white p-8 shadow-sm">
                <AccountNav customer={customer} />
              </div>
            )}
          </aside>

          <main className="flex-1 rounded-[36px] border border-gray-200 bg-white p-10 shadow-sm">
            {children}
          </main>
        </div>

        <div className="rounded-[36px] border border-gray-200 bg-white p-10 shadow-sm">
          <div className="flex flex-col gap-6 small:flex-row small:items-center small:justify-between">
            <div>
              <h3 className="text-xl font-semibold text-ui-fg-base">Need help?</h3>
              <p className="mt-2 text-base leading-7 text-ui-fg-muted">
                Find answers in our customer service section whenever you need assistance.
              </p>
            </div>
            <div>
              <UnderlineLink href="/customer-service">
                Customer Service
              </UnderlineLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountLayout
