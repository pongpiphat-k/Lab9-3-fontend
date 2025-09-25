export type AuctionItemType = 'ELECTRONICS'|'BOOKS'|'TOYS'|'ART'|'FURNITURE'
export interface AuctionItemDto {
  id: number; description: string; type: AuctionItemType;
  bidsCount: number; successfulBidAmount: number|null;
}
