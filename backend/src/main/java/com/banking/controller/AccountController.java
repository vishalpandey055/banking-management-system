package com.banking.controller;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.banking.dot.request.CreateAccountRequest;
import com.banking.dot.request.TransferRequest;
import com.banking.dot.response.ApiResponse;
import com.banking.entity.Account;
import com.banking.service.AccountService;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService){
        this.accountService = accountService;
    }

    // =============================
    // CREATE ACCOUNT
    // =============================

    @PostMapping("/create")
    public ResponseEntity<ApiResponse> createAccount(
            @Valid @RequestBody CreateAccountRequest request){

        Account account = accountService.createAccount(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ApiResponse("Account created successfully", account));
    }


    // =============================
    // DEPOSIT MONEY
    // =============================

    @PostMapping("/deposit")
    public ResponseEntity<ApiResponse> deposit(
            @Valid @RequestBody TransferRequest request){

        accountService.deposit(
                request.getFromAccount(),
                request.getAmount()
        );

        return ResponseEntity.ok(
                new ApiResponse("Money deposited successfully", null)
        );
    }


    // =============================
    // WITHDRAW MONEY
    // =============================

    @PostMapping("/withdraw")
    public ResponseEntity<ApiResponse> withdraw(
            @Valid @RequestBody TransferRequest request){

        accountService.withdraw(
                request.getFromAccount(),
                request.getAmount()
        );

        return ResponseEntity.ok(
                new ApiResponse("Money withdrawn successfully", null)
        );
    }


    // =============================
    // TRANSFER MONEY
    // =============================

    @PostMapping("/transfer")
    public ResponseEntity<ApiResponse> transfer(
            @Valid @RequestBody TransferRequest request){

        accountService.transferMoney(
                request.getFromAccount(),
                request.getToAccount(),
                request.getAmount()
        );

        return ResponseEntity.ok(
                new ApiResponse("Transfer successful", null)
        );
    }


    // =============================
    // GET ACCOUNT BALANCE
    // =============================

    @GetMapping("/balance/{accountNumber}")
    public ResponseEntity<ApiResponse> getBalance(
            @PathVariable String accountNumber){

        Double balance = accountService.getBalance(accountNumber);

        return ResponseEntity.ok(
                new ApiResponse("Balance fetched successfully", balance)
        );
    }

}