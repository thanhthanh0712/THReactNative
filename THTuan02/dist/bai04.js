"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRandomNumber = getRandomNumber;
function getRandomNumber() {
    return new Promise((resolve, reject) => {
        const random = Math.random();
        setTimeout(() => {
            if (random >= 0) {
                resolve(random);
            }
            else {
                reject(new Error("Failed to generate a random number"));
            }
        }, 1000);
    });
}
