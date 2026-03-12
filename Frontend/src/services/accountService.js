import apiClient from "../api/apiClient";

// Create Account
export const createAccount = (data) => {
  return apiClient.post("/accounts/create", data);
};

// Transfer Money
export const transferMoney = (data) => {
  return apiClient.post("/api/accounts/transfer", data);
};

// Deposit Money
export const depositMoney = (data) => {
  return apiClient.post("/api/accounts/deposit", data);
};

// Withdraw Money
export const withdrawMoney = (data) => {
  return apiClient.post("/api/accounts/withdraw", data);
};

// Get Balance
export const getBalance = (accountNumber) => {
  return apiClient.get(`/api/accounts/balance/${accountNumber}`);
};
