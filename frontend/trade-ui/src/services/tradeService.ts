import axios from "axios"
import { type Trade } from "../types/Trade"

const API_URL = "http://localhost:8080/api/trades"

export const getTrades = () => {
  return axios.get<Trade[]>(API_URL)
}

export const createTrade = (trade: Trade) =>
    axios.post(API_URL, trade)

export const deleteTrade = (tradeId: number) =>
    axios.delete(`${API_URL}/${tradeId}`)
