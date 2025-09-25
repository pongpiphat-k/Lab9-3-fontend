import type { AuctionItemDto, AuctionItemType } from './types'

const BASE = import.meta.env.VITE_API_BASE as string

export async function fetchItems(params: {
  description?: string; type?: AuctionItemType; maxSuccessfulBid?: number
} = {}): Promise<AuctionItemDto[]> {
  const url = new URL(`${BASE}/auction-items`)
  Object.entries(params).forEach(([k,v]) => {
    if (v !== undefined && v !== null && `${v}`.length) url.searchParams.set(k, `${v}`)
  })
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}
