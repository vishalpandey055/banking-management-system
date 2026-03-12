package com.banking.dot.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class CreateAccountRequest {

    @NotNull(message = "User ID is required")
    private Long userId;

    @NotNull(message = "Initial balance is required")
    @Positive(message = "Initial balance must be greater than 0")
    private Double initialBalance;

}