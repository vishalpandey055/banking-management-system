package com.banking.controller;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import com.banking.entity.Transaction;
import com.banking.service.TransactionService;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService){
        this.transactionService = transactionService;
    }

    @GetMapping("/{accountNumber}")
    public Page<Transaction> history(
            @PathVariable String accountNumber,
            Pageable pageable){

        return transactionService.getAccountTransactions(accountNumber, pageable);
    }
}