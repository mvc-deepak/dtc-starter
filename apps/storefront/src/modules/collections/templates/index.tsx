import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import PaginatedProducts from "@modules/store/templates/paginated-products"
import { HttpTypes } from "@medusajs/types"
import { OptionValueIds } from "@lib/util/product-option-filters"

export default function CollectionTemplate({
  sortBy,
  collection,
  page,
  countryCode,
  optionValueIds,
}: {
  sortBy?: SortOptions
  collection: HttpTypes.StoreCollection
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="content-container py-10">
      <div className="grid grid-cols-1 small:grid-cols-[280px_1fr] gap-6">
        <div className="hidden small:block">
          <div className="rounded-[32px] border border-gray-200 bg-[#f7f8fb] p-6 shadow-sm">
            <RefinementList sortBy={sort} hideOptionsPicker />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
            <div className="mb-6 text-2xl-semi">
              <h1>{collection.title}</h1>
            </div>
            <Suspense
              fallback={
                <SkeletonProductGrid
                  numberOfProducts={collection.products?.length}
                />
              }
            >
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
                collectionId={collection.id}
                countryCode={countryCode}
                optionValueIds={optionValueIds}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}
