package com.banking.dot.request;


import lombok.Data;



@Data
public class TransferRequest {

    private String fromAccount;
    private String toAccount;
    private Double amount;

}