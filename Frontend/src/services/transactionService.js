import apiClient from "../api/apiClient";

// Get transactions for an account
export const getTransactions = (accountNumber) => {
  return apiClient.get(`/api/transactions/${accountNumber}`);
};