"use strict";
var chainPromise = new Promise((resolve, reject) => {
    resolve(Math.pow(2, 2));
});
chainPromise
    .then((number) => {
    return number * number;
})
    .then((number) => {
    return number + 5;
})
    .then((number) => console.log(number));
