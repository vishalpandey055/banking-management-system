package com.banking.dot.response;

import lombok.Data;

@Data
public class AccountResponse {

    private String accountNumber;

    private Double balance;
    
    private String status;

}