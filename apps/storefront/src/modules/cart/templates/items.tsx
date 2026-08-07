import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Heading, Table } from "@modules/common/components/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items
  return (
    <div>
      <div className="pb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Heading className="text-4xl leading-[3rem]">Cart</Heading>
          <p className="text-base text-ui-fg-muted mt-2">
            Manage your basket items, quantities, and discounts before checkout.
          </p>
        </div>
        <div className="rounded-full bg-ui-interactive/10 px-4 py-2 text-sm font-semibold text-ui-interactive">
          {items?.length || 0} items in cart
        </div>
      </div>

      <div className="overflow-hidden rounded-[32px] border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 bg-[#f7f8fb] px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <Heading className="text-lg-semi">Items in cart</Heading>
            <span className="text-sm text-ui-fg-muted">{items?.length || 0} products</span>
          </div>
        </div>
        <Table>
          <Table.Header className="border-t-0">
            <Table.Row className="text-ui-fg-subtle txt-medium-plus">
              <Table.HeaderCell className="!pl-0">Product</Table.HeaderCell>
              <Table.HeaderCell></Table.HeaderCell>
              <Table.HeaderCell>Qty</Table.HeaderCell>
              <Table.HeaderCell className="hidden small:table-cell">Price</Table.HeaderCell>
              <Table.HeaderCell className="!pr-0 text-right">Total</Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {items
              ? items
                  .sort((a, b) => {
                    return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                  })
                  .map((item) => {
                    return (
                      <Item
                        key={item.id}
                        item={item}
                        currencyCode={cart?.currency_code}
                      />
                    )
                  })
              : repeat(5).map((i) => {
                  return <SkeletonLineItem key={i} />
                })}
          </Table.Body>
        </Table>
      </div>
    </div>
  )
}

export default ItemsTemplate
