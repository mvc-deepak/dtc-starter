import { listCategories } from "@lib/data/categories";
import { listCollections } from "@lib/data/collections";
import { Text, clx } from "@modules/common/components/ui";

import LocalizedClientLink from "@modules/common/components/localized-client-link";
import MedusaCTA from "@modules/layout/components/medusa-cta";

export default async function Footer() {
  const { collections } = await listCollections({
    fields: "*products",
  })
  const productCategories = await listCategories()
  const topCategories =
    productCategories?.filter((category) => !category.parent_category).slice(
      0,
      6
    ) ?? []

  return (
    <footer className="bg-[#eff3fb] w-full">
      <div className="content-container py-16">
        <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.9fr] gap-10">
          <div className="rounded-[32px] border border-gray-200 bg-white p-10 shadow-sm">
            <LocalizedClientLink
              href="/"
              className="text-3xl font-semibold uppercase tracking-[0.18em] text-ui-fg-base hover:text-ui-interactive"
            >
              Medusa Store
            </LocalizedClientLink>
            <p className="mt-4 max-w-2xl text-base text-ui-fg-muted">
              A beautiful storefront built with Medusa and Next.js. Browse products,
              manage orders, and create a premium shopping experience.
            </p>
          </div>

          <div className="rounded-[32px] border border-gray-200 bg-white p-10 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-sm">
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-[0.26em] text-ui-fg-muted">
                  Categories
                </span>
                <ul className="grid gap-3" data-testid="footer-categories">
                  {topCategories.map((category) => (
                    <li key={category.id} className="text-ui-fg-subtle txt-small">
                      <LocalizedClientLink
                        className="hover:text-ui-fg-base"
                        href={`/categories/${category.handle}`}
                        data-testid="category-link"
                      >
                        {category.name}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-[0.26em] text-ui-fg-muted">
                  Collections
                </span>
                <ul className="grid gap-3 text-ui-fg-subtle text-sm">
                  {collections?.slice(0, 6).map((collection) => (
                    <li key={collection.id}>
                      <LocalizedClientLink
                        className="hover:text-ui-fg-base"
                        href={`/collections/${collection.handle}`}
                      >
                        {collection.title}
                      </LocalizedClientLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-[0.26em] text-ui-fg-muted">
                  Medusa
                </span>
                <ul className="grid gap-3 text-ui-fg-subtle text-sm">
                  <li>
                    <a
                      href="https://github.com/medusajs"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ui-fg-base"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://docs.medusajs.com"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ui-fg-base"
                    >
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/medusajs/dtc-starter"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-ui-fg-base"
                    >
                      Source code
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-y-4 xsmall:flex-row justify-between text-ui-fg-muted">
          <Text className="txt-compact-small">
            © {new Date().getFullYear()} Medusa Store. All rights reserved.
          </Text>
          <MedusaCTA />
        </div>
      </div>
    </footer>
  )
}
