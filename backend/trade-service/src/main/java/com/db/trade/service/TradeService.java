package com.db.trade.service;

import org.springframework.stereotype.Service;

import com.db.trade.model.Trade;
import com.db.trade.repository.TradeRepository;

import lombok.RequiredArgsConstructor;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TradeService {
    
    private final TradeRepository tradeRepository;

    public Trade createTrade(Trade trade){
        trade.setStatus("NEW");
        return tradeRepository.save(trade);
    }

    public List<Trade> getAllTrades(){
        return tradeRepository.findAll();
    }

    public Trade getTrade(Long id){
        return tradeRepository.findById(id).orElseThrow(() -> new RuntimeException("Trade not found"));
    }

    public Trade updateTrade(Long id, Trade updated){
        Trade trade = getTrade(id);

        trade.setCounterparty(updated.getCounterparty());
        trade.setInstrument(updated.getInstrument());
        trade.setQuantity(updated.getQuantity());
        trade.setPrice(updated.getPrice());

        return tradeRepository.save(trade);
    }

    public void deleteTrade(Long id){
        tradeRepository.deleteById(id);
    }
}
