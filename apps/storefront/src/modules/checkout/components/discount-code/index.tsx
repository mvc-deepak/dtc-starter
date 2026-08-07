"use client"

import { Badge, Button, Heading, Input, Text } from "@modules/common/components/ui"
import React from "react"

import { applyPromotions } from "@lib/data/cart"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import Trash from "@modules/common/icons/trash"
import ErrorMessage from "../error-message"

type DiscountCodeProps = {
  cart: HttpTypes.StoreCart
}

const DiscountCode: React.FC<DiscountCodeProps> = ({ cart }) => {
  const [isOpen, setIsOpen] = React.useState(false)
  const [errorMessage, setErrorMessage] = React.useState("")

  const { promotions = [] } = cart

  const removePromotionCode = async (code: string) => {
    const validPromotions = promotions.filter(
      (promotion) => promotion.code !== code
    )

    await applyPromotions(
      validPromotions.filter((p) => p.code !== undefined).map((p) => p.code!)
    )
  }

  const addPromotionCode = async (formData: FormData) => {
    setErrorMessage("")

    const code = formData.get("code")
    if (!code) {
      return
    }

    const codes = promotions
      .filter((p) => p.code !== undefined)
      .map((p) => p.code!)
    codes.push(code.toString())

    try {
      await applyPromotions(codes)
    } catch (e) {
      setErrorMessage(e instanceof Error ? e.message : String(e))
    }
  }

  return (
    <div className="rounded-[28px] border border-gray-200 bg-[#f7f8fb] p-6 shadow-sm w-full">
      <div className="bg-white rounded-[24px] p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-4">
          <div>
            <Heading level="h3" className="text-lg-semi">
              Promotion codes
            </Heading>
            <Text className="text-ui-fg-muted mt-2">
              Apply discount codes to save instantly on your order.
            </Text>
          </div>
          <Button
            type="button"
            variant="transparent"
            className="text-ui-fg-interactive"
            onClick={() => setIsOpen(!isOpen)}
            data-testid="add-discount-button"
          >
            {isOpen ? "Hide code entry" : "Add code"}
          </Button>
        </div>

        {isOpen && (
          <form
            onSubmit={async (event) => {
              event.preventDefault()
              const formData = new FormData(event.currentTarget)
              await addPromotionCode(formData)
            }}
            className="grid gap-4 mb-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                className="w-full"
                id="promotion-input"
                name="code"
                type="text"
                placeholder="Enter promo code"
                data-testid="discount-input"
              />
              <Button
                size="large"
                type="submit"
                data-testid="discount-apply-button"
              >
                Apply
              </Button>
            </div>

            <ErrorMessage
              error={errorMessage}
              data-testid="discount-error-message"
            />
          </form>
        )}

        {promotions.length > 0 && (
          <div className="space-y-3">
            <Heading className="text-base-semi" level="h3">
              Applied promotions
            </Heading>
            <div className="space-y-3">
              {promotions.map((promotion) => (
                <div
                  key={promotion.id}
                  className="flex items-center justify-between gap-4 rounded-[20px] border border-gray-200 bg-[#f7f8fb] p-4"
                  data-testid="discount-row"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Badge
                      color={promotion.is_automatic ? "green" : "grey"}
                      className="truncate"
                    >
                      {promotion.code}
                    </Badge>
                    <span className="truncate text-sm text-ui-fg-base">
                      {promotion.application_method?.value !== undefined &&
                        promotion.application_method.currency_code !== undefined &&
                        (promotion.application_method.type === "percentage"
                          ? `${promotion.application_method.value}% off`
                          : convertToLocale({
                              amount: +promotion.application_method.value,
                              currency_code:
                                promotion.application_method.currency_code,
                            }))}
                    </span>
                  </div>

                  {!promotion.is_automatic && (
                    <button
                      className="flex items-center text-ui-fg-interactive hover:text-ui-fg-interactive-hover"
                      onClick={() => {
                        if (!promotion.code) {
                          return
                        }

                        removePromotionCode(promotion.code)
                      }}
                      data-testid="remove-discount-button"
                      type="button"
                    >
                      <Trash size={14} />
                      <span className="sr-only">
                        Remove discount code from order
                      </span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DiscountCode

