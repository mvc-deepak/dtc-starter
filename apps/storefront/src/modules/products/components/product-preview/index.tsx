import { Text } from "@modules/common/components/ui"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region: _region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block overflow-hidden rounded-[28px] border border-ui-border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
    >
      <div data-testid="product-wrapper">
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="full"
          isFeatured={isFeatured}
        />
        <div className="flex flex-col gap-y-3 mt-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs uppercase tracking-[0.24em] text-ui-fg-muted">
              {product.collection?.title}
            </span>
            {cheapestPrice && (
              <span className="text-base font-semibold text-ui-fg-base">
                <PreviewPrice price={cheapestPrice} />
              </span>
            )}
          </div>
          <Text
            className="text-lg font-semibold text-ui-fg-base line-clamp-2"
            data-testid="product-title"
          >
            {product.title}
          </Text>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
