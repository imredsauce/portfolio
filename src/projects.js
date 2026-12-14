import merchant from "./assets/merchant.svg";
import hotel from "./assets/hotel.svg";
import payments from "./assets/payments.svg";
export const projects = [
  {
    name: "Payment Aggregator",
    status: "In development",
    stack: "Vue.js · Laravel · REST APIs",
    summary:
      "I’m building a payment aggregator that connects merchant applications to payment services through REST APIs.",
    detail:
      "Pay Parking is one of the integrations. It sends parking payments through the aggregator and keeps payment records in sync so staff can check transaction status.",
    art: payments,
  },
  {
    name: "Habitat Hotels",
    stack: "Vue.js · Laravel · MySQL",
    summary:
      "A booking site and reception workspace for multiple hotel properties.",
    detail:
      "Guests and front desk staff use the same room inventory. Laravel manages reservations, prices, and payments, while Vue and Vuetify provide separate screens for guests, receptionists, and administrators.",
    art: hotel,
  },
  {
    name: "Merchant Portal",
    stack: "Vue.js · Laravel · Vuetify",
    summary:
      "A dashboard where merchants can collect payments, review transactions, and reconcile daily totals.",
    detail:
      "Staff can accept QR Ph payments and check individual transactions against the daily reconciliation report. Laravel manages access by role, and the Vue interface brings payment collection and reporting together.",
    art: merchant,
  },
];
