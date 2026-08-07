import { Suspense } from "react"

import { OptionValueIds } from "@lib/util/product-option-filters"
import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  page,
  countryCode,
  optionValueIds,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  optionValueIds?: OptionValueIds
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "created_at"

  return (
    <div className="content-container py-16" data-testid="category-container">
      <div className="grid grid-cols-1 gap-8 small:grid-cols-[300px_1fr]">
        <div className="hidden small:block">
          <div className="sticky top-10 rounded-[32px] border border-gray-200 bg-[#f7f8fb] p-6 shadow-sm">
            <RefinementList sortBy={sort} />
          </div>
        </div>

        <div className="space-y-8">
          <div className="rounded-[32px] border border-gray-200 bg-white p-10 shadow-sm">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.28em] text-ui-fg-subtle">
                Catalog
              </span>
              <h1 className="text-5xl font-semibold text-ui-fg-base" data-testid="store-page-title">
                Browse all products
              </h1>
              <p className="max-w-2xl text-base text-ui-fg-muted">
                Discover the latest collection with filterable categories and smart sorting.
              </p>
            </div>
          </div>
          <div className="rounded-[32px] border border-gray-200 bg-white p-6 shadow-sm">
            <Suspense fallback={<SkeletonProductGrid />}>
              <PaginatedProducts
                sortBy={sort}
                page={pageNumber}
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

export default StoreTemplate
