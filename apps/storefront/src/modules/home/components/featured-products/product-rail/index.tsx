import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@modules/common/components/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts) {
    return null
  }

  return (
    <section className="content-container py-12 small:py-20">
      <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm sm:p-10">
        <div className="flex flex-col gap-4 small:flex-row small:items-center small:justify-between mb-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.24em] text-ui-fg-subtle">
              Featured collection
            </span>
            <h2 className="text-3xl font-semibold text-ui-fg-base">
              {collection.title}
            </h2>
          </div>
          <InteractiveLink href={`/collections/${collection.handle}`}>
            View all
          </InteractiveLink>
        </div>
        <div className="grid grid-cols-1 gap-6 small:grid-cols-2 medium:grid-cols-3">
          {pricedProducts &&
            pricedProducts.map((product) => (
              <ProductPreview
                key={product.id}
                product={product}
                region={region}
                isFeatured
              />
            ))}
        </div>
      </div>
    </section>
  )
}
