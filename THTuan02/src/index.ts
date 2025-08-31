import { sayHelloAsync } from "./bai01";
// bai 01
sayHelloAsync.then((message) => {
  console.log(message); // Output after 2 seconds: Hello Async
});

// bai02
import { getNumberAsync } from "./bai02";
getNumberAsync().then((num) => {
  console.log(num);
});

// bai 03
import { throwError } from "./bai03";
throwError()
  .then(() => {
    console.log("This will not run");
  })
  .catch((error: Error) => {
    console.error(error.message);
  });

// bai 04
import { getRandomNumber } from "./bai04";
getRandomNumber()
  .then((num: number) => {
    console.log("Random number:", num);
  })
  .catch((error: Error) => {
    console.error("Error:", error.message);
  });

// bai 05
import { simulateTask } from "./bai05";
simulateTask(2000)
  .then((message: string) => {
    console.log(message);
  })
  .catch((error: Error) => {
    console.error("Error:", error.message);
  });

// bai 06
import "./bai06";

// bai 07
