"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.throwError = throwError;
function throwError() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Something went wrong"));
        }, 1000);
    });
}
