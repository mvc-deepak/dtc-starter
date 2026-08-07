"use client"

import { ArrowRightOnRectangle } from "@medusajs/icons"
import { clx } from "@modules/common/components/ui"
import { useParams, usePathname } from "next/navigation"

import { signout } from "@lib/data/customer"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ChevronDown from "@modules/common/icons/chevron-down"
import MapPin from "@modules/common/icons/map-pin"
import Package from "@modules/common/icons/package"
import User from "@modules/common/icons/user"

const AccountNav = ({
  customer,
}: {
  customer: HttpTypes.StoreCustomer | null
}) => {
  const route = usePathname()
  const { countryCode } = useParams() as { countryCode: string }

  const handleLogout = async () => {
    await signout(countryCode)
  }

  return (
    <div>
      <div className="small:hidden" data-testid="mobile-account-nav">
        {route !== `/${countryCode}/account` ? (
          <LocalizedClientLink
            href="/account"
            className="flex items-center gap-x-2 text-sm font-semibold text-ui-fg-base py-3 px-4 rounded-2xl bg-white border border-gray-200 shadow-sm"
            data-testid="account-main-link"
          >
            <>
              <ChevronDown className="transform rotate-90" />
              <span>Account</span>
            </>
          </LocalizedClientLink>
        ) : (
          <div className="rounded-[28px] border border-gray-200 bg-white p-4 shadow-sm">
            <div className="text-xl-semi mb-4 px-4">
              Hello {customer?.first_name}
            </div>
            <div className="text-base-regular flex flex-col divide-y divide-gray-200">
              <LocalizedClientLink
                href="/account/profile"
                className="flex items-center justify-between gap-x-4 py-4 px-4 hover:bg-ui-bg-subtle rounded-2xl"
                data-testid="profile-link"
              >
                <div className="flex items-center gap-x-2">
                  <User size={20} />
                  <span>Profile</span>
                </div>
                <ChevronDown className="transform -rotate-90" />
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/account/addresses"
                className="flex items-center justify-between gap-x-4 py-4 px-4 hover:bg-ui-bg-subtle rounded-2xl"
                data-testid="addresses-link"
              >
                <div className="flex items-center gap-x-2">
                  <MapPin size={20} />
                  <span>Addresses</span>
                </div>
                <ChevronDown className="transform -rotate-90" />
              </LocalizedClientLink>
              <LocalizedClientLink
                href="/account/orders"
                className="flex items-center justify-between gap-x-4 py-4 px-4 hover:bg-ui-bg-subtle rounded-2xl"
                data-testid="orders-link"
              >
                <div className="flex items-center gap-x-2">
                  <Package size={20} />
                  <span>Orders</span>
                </div>
                <ChevronDown className="transform -rotate-90" />
              </LocalizedClientLink>
              <button
                type="button"
                className="flex items-center justify-between gap-x-4 py-4 px-4 w-full text-left hover:bg-ui-bg-subtle rounded-2xl"
                onClick={handleLogout}
                data-testid="logout-button"
              >
                <div className="flex items-center gap-x-2 text-red-700">
                  <ArrowRightOnRectangle />
                  <span>Log out</span>
                </div>
                <ChevronDown className="transform -rotate-90" />
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="hidden small:block" data-testid="account-nav">
        <div className="rounded-[28px] border border-gray-200 bg-white p-6 shadow-sm">
          <div className="pb-4 border-b border-gray-200 mb-6">
            <h3 className="text-base-semi uppercase tracking-[0.16em] text-ui-fg-subtle">
              Account
            </h3>
          </div>
          <div className="text-base-regular">
            <ul className="flex flex-col gap-y-3">
              <li>
                <AccountNavLink
                  href="/account"
                  route={route!}
                  data-testid="overview-link"
                >
                  Overview
                </AccountNavLink>
              </li>
              <li>
                <AccountNavLink
                  href="/account/profile"
                  route={route!}
                  data-testid="profile-link"
                >
                  Profile
                </AccountNavLink>
              </li>
              <li>
                <AccountNavLink
                  href="/account/addresses"
                  route={route!}
                  data-testid="addresses-link"
                >
                  Addresses
                </AccountNavLink>
              </li>
              <li>
                <AccountNavLink
                  href="/account/orders"
                  route={route!}
                  data-testid="orders-link"
                >
                  Orders
                </AccountNavLink>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-2xl px-4 py-3 text-left text-red-700 font-medium hover:bg-ui-bg-subtle"
                  data-testid="logout-button"
                >
                  Log out
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

type AccountNavLinkProps = {
  href: string
  route: string
  children: React.ReactNode
  "data-testid"?: string
}

const AccountNavLink = ({
  href,
  route,
  children,
  "data-testid": dataTestId,
}: AccountNavLinkProps) => {
  const { countryCode }: { countryCode: string } = useParams()

  const active = route.split(countryCode)[1] === href
  return (
    <LocalizedClientLink
      href={href}
      className={clx("text-ui-fg-subtle hover:text-ui-fg-base", {
        "text-ui-fg-base font-semibold": active,
      })}
      data-testid={dataTestId}
    >
      {children}
    </LocalizedClientLink>
  )
}

export default AccountNav
