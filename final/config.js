// my personal numbers, from roll number FA24-BCS-161
const N = 61;

module.exports = {
  P: (N % 5) + 8,  // products to seed = 9
  S: (N % 4) + 4,  // products per page = 5
  L: (N % 6) + 2   // low stock limit = 3
};
