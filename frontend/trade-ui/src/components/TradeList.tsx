import { useEffect, useState } from "react"
import { getTrades } from "../services/tradeService"
import type { Trade } from "../types/Trade"

function TradeList() {

 const [trades,setTrades] = useState<Trade[]>([])

 useEffect(() => {

  getTrades()
   .then(res => setTrades(res.data))

 }, [])

 return (

  <div>

   <h2>Trade List</h2>

   <table border={1}>

    <thead>
     <tr>
      <th>ID</th>
      <th>Counterparty</th>
      <th>Instrument</th>
      <th>Quantity</th>
     </tr>
    </thead>

    <tbody>

     {trades.map(t => (

      <tr key={t.tradeId}>
       <td>{t.tradeId}</td>
       <td>{t.counterparty}</td>
       <td>{t.instrument}</td>
       <td>{t.quantity}</td>
      </tr>

     ))}

    </tbody>

   </table>

  </div>

 )

}

export default TradeList