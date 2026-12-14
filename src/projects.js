import school from "./assets/school.svg";
import hotel from "./assets/hotel.svg";
import parking from "./assets/parking.svg";
export const projects = [
  {
    name: "Pay Parking",
    stack: "Vue.js · Laravel · REST APIs",
    summary:
      "A parking payment application with a public merchant directory and a dashboard for staff.",
    detail:
      "The Vue interface separates the public directory from the tools staff use to manage merchants and payments. Laravel handles access permissions and the API integration that keeps payment records in sync.",
    art: parking,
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
    name: "eLearning",
    stack: "Vue.js · Laravel · Inertia",
    summary:
      "A multi-tenant learning platform for schools and training providers.",
    detail:
      "Each organization has its own branded portal. Instructors create courses, lessons, and exams, while learners can save answers and track progress. Inertia connects the Vue pages to Laravel, which manages tenant data and assessment results.",
    art: school,
  },
];
