package com.banking.service;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.banking.dot.request.CreateAccountRequest;
import com.banking.entity.Account;
import com.banking.entity.Transaction;
import com.banking.entity.User;
import com.banking.repository.AccountRepository;
import com.banking.repository.TransactionRepository;
import com.banking.repository.UserRepository;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository userRepository;
    private final TransactionRepository transactionRepository;

    public AccountService(AccountRepository accountRepository,
                          UserRepository userRepository,
                          TransactionRepository transactionRepository) {

        this.accountRepository = accountRepository;
        this.userRepository = userRepository;
        this.transactionRepository = transactionRepository;
    }

    // =============================
    // CREATE ACCOUNT
    // =============================

    public Account createAccount(CreateAccountRequest request){

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Account account = new Account();

        account.setAccountNumber(generateAccountNumber());
        account.setBalance(request.getInitialBalance());
        account.setStatus("ACTIVE");
        account.setUser(user);

        return accountRepository.save(account);
    }

    // =============================
    // GET BALANCE
    // =============================

    public Double getBalance(String accountNumber){

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        return account.getBalance();
    }

    // =============================
    // DEPOSIT MONEY
    // =============================

    @Transactional
    public void deposit(String accountNumber, Double amount){

        validateAmount(amount);

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        validateAccountStatus(account);

        account.setBalance(account.getBalance() + amount);

        accountRepository.save(account);

        saveTransaction("SELF", accountNumber, amount, "DEPOSIT");
    }

    // =============================
    // WITHDRAW MONEY
    // =============================

    @Transactional
    public void withdraw(String accountNumber, Double amount){

        validateAmount(amount);

        Account account = accountRepository
                .findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        validateAccountStatus(account);

        if(account.getBalance() < amount){
            throw new RuntimeException("Insufficient balance");
        }

        account.setBalance(account.getBalance() - amount);

        accountRepository.save(account);

        saveTransaction(accountNumber, "SELF", amount, "WITHDRAW");
    }

    // =============================
    // TRANSFER MONEY
    // =============================

    @Transactional
    public void transferMoney(String from, String to, Double amount){

        validateAmount(amount);

        Account sender = accountRepository
                .findByAccountNumber(from)
                .orElseThrow(() -> new RuntimeException("Sender account not found"));

        Account receiver = accountRepository
                .findByAccountNumber(to)
                .orElseThrow(() -> new RuntimeException("Receiver account not found"));

        validateAccountStatus(sender);
        validateAccountStatus(receiver);

        if(sender.getBalance() < amount){
            throw new RuntimeException("Insufficient balance");
        }

        sender.setBalance(sender.getBalance() - amount);
        receiver.setBalance(receiver.getBalance() + amount);

        accountRepository.save(sender);
        accountRepository.save(receiver);

        saveTransaction(from, to, amount, "TRANSFER");
    }

    // =============================
    // SAVE TRANSACTION
    // =============================

    private void saveTransaction(String from, String to, Double amount, String type){

        Transaction tx = new Transaction();

        tx.setFromAccount(from);
        tx.setToAccount(to);
        tx.setAmount(amount);
        tx.setType(type);
        tx.setTimestamp(LocalDateTime.now());

        transactionRepository.save(tx);
    }

    // =============================
    // VALIDATE AMOUNT
    // =============================

    private void validateAmount(Double amount){

        if(amount == null || amount <= 0){
            throw new RuntimeException("Invalid amount");
        }
    }

    // =============================
    // VALIDATE ACCOUNT STATUS
    // =============================

    private void validateAccountStatus(Account account){

        if(!"ACTIVE".equals(account.getStatus())){
            throw new RuntimeException("Account is not active");
        }
    }

    // =============================
    // GENERATE ACCOUNT NUMBER
    // =============================

    private String generateAccountNumber(){
        return "ACC" + System.currentTimeMillis();
    }
}