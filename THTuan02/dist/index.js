"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bai01_1 = require("./bai01");
// bai 01
bai01_1.sayHelloAsync.then((message) => {
    console.log(message); // Output after 2 seconds: Hello Async
});
// bai02
const bai02_1 = require("./bai02");
(0, bai02_1.getNumberAsync)().then((num) => {
    console.log(num);
});
// bai 03
const bai03_1 = require("./bai03");
(0, bai03_1.throwError)()
    .then(() => {
    console.log("This will not run");
})
    .catch((error) => {
    console.error(error.message);
});
// bai 04
const bai04_1 = require("./bai04");
(0, bai04_1.getRandomNumber)()
    .then((num) => {
    console.log("Random number:", num);
})
    .catch((error) => {
    console.error("Error:", error.message);
});
// bai 05
const bai05_1 = require("./bai05");
(0, bai05_1.simulateTask)(2000)
    .then((message) => {
    console.log(message);
})
    .catch((error) => {
    console.error("Error:", error.message);
});
// bai 06
require("./bai06");
// bai 07
