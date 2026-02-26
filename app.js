// 1️ forEach – ფასების დაბეჭდვა
// გაქვს პროდუქტის ფასების მასივი:
// let prices = [15, 40, 25, 10];
// 🔹 დაბეჭდე თითოეული ფასი კონსოლში ტექსტით:
// Price: 15$

// let prices = [15, 40, 25, 10];

// prices.forEach(function(price) {
//     console.log("Price: " + price + "$");
// });

// 2️ reduce – ჯამი
// let numbers = [5, 10, 15];
// 🔹 reduce გამოყენებით გამოთვალე ყველა რიცხვის ჯამი.

// let numbers = [5, 10, 15];

// let sum = numbers.reduce(function (sum, item) {
//   return sum + item;
// });

// console.log(sum);

// 3️ map – ფასის გაზრდა
// let prices = [100, 200, 300];
// 🔹 შექმენი ახალი მასივი, სადაც თითოეული ფასი გაზრდილია 10%-ით.

// let prices = [100, 200, 300];
// let newarr = prices.map(function (prices) {
//   return prices * 1.1;
// });

// console.log(newarr);

// map – სახელების დიდი ასოებით
// let names = ["nika", "ana", "luka"];
// 🔹 შექმენი ახალი მასივი, სადაც ყველა სახელი იქნება დიდი ასოებით.

// let names = ["nika" "ana", "luka"];
// let newarr = names.map(function (names) {
//   return names.toLocaleUpperCase();
// });

// console.log(newarr);

// filter – სრულწლოვანები
// let ages = [12, 18, 25, 14, 30];
// 🔹 შექმენი ახალი მასივი, სადაც იქნება მხოლოდ 18 და მეტი ასაკის მომხმარებლები.

// let ages = [12, 18, 25, 14, 30];
// let newarr = ages.filter(function (ages) {
//   return ages >= 18;
// });

// console.log(newarr);

// 6️ filter – ძვირიანი პროდუქტები
// let prices = [50, 120, 30, 200, 80];
// 🔹 დააბრუნე მხოლოდ ის ფასები, რომლებიც მეტია 100-ზე.

// let prices = [50, 120, 30, 200, 80];
// let newarr = prices.filter(function (prices) {
//   return prices > 100;
// });

// console.log(newarr);

// 7️ sort – დალაგება ზრდადობით
// let numbers = [40, 10, 100, 25];
// 🔹 დაალაგე რიცხვები ზრდადობით.

// let numbers = [40, 10, 100, 25];
// let newarr = numbers.sort(function (first, second) {
//   return first - second;
// });

// console.log(newarr);

// sort + reverse – კლებადობით
// let scores = [55, 90, 70, 100, 60];
// 🔹 დაალაგე ქულები კლებადობით.

// let scores = [55, 90, 70, 100, 60];
// let newarr = scores.sort(function (first, second) {
//   return first - second;
// });

// console.log(newarr.reverse());

