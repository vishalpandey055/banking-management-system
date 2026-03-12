package com.banking.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.banking.entity.Transaction;
import com.banking.repository.TransactionRepository;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository){
        this.transactionRepository = transactionRepository;
    }

    public Page<Transaction> getAccountTransactions(
            String accountNumber,
            Pageable pageable){

        return transactionRepository
                .findByFromAccountOrToAccount(
                        accountNumber,
                        accountNumber,
                        pageable
                );
    }
}