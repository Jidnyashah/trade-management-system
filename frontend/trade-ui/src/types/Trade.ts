export interface Trade {
  tradeId?: number
  counterparty: string
  instrument: string
  quantity: number
  price: number
  tradeDate: string
  status?: string
}