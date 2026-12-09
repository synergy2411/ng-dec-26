// DESTRUCTURING : unpack the collection (Array / Object)
// - Array : Ordered Collection (by index)
// - Object : Unordered Collection

const { Children } = require("react");

// let friends = ["Monica", "Ross", "Rachel", "Chandler"];
// let [f1, , f3, f4, f5] = friends;
// console.log(f3); // ?

// let user = {
//   firstName: "John",
//   lastName: "Doe",
//   age: 23,
//   address: {
//     street: "201 Main Road",
//     city: "Pune",
//   },
//   friends: ["Monica", "Ross", "Rachel", "Chandler"],
// };

// let {
//   firstName: fn,
//   lastName,
//   age,
//   address: { street, city },
//   friends: [fr1, fr2, fr3, fr4],
// } = user;
// console.log(fn, city, age, street); // ?

// let users = [
//   { email: "monica@test", age: 21 },
//   { email: "john@test", age: 22 },
//   { email: "ross@test", age: 23 },
// ];

// let [user1, user2, user3] = users;

// let { email: userOneEmail, age: userOneAge } = user1;

// let { email: userTwoEmail, age: userTwoAge } = user2;

// console.log("User 1 : ", userOneEmail, userOneAge);

// let [
//   { email: user1Email, age: user1Age },
//   { email: user2Email, age: user2Age },
// ] = users;
// console.log(user1Email, user1Age);

// PROMISES : placeholder for asynchronously delivered value

// Promise builder

function promiseBuilder(ms) {
  const promise = new Promise((resolve, reject) => {
    if (ms > 1000) {
      reject(new Error("Too long time taken!"));
    } else {
      setTimeout(() => {
        resolve({ message: "success" });
      }, ms);
    }
  });
  return promise;
}

// Promise Consume
// - then...catch
// - async...await

// async function promiseConsumer() {
//   try {
//     const response = await promiseBuilder(1500);
//     console.log("Response : ", response);
//     const message = await response.message;
//     console.log("Message : ", message);
//   } catch (err) {
//     console.log("ERROR : ", err);
//   }
// }

// promiseConsumer();

// function promiseConsumer() {
//   console.log("START");
//   promiseBuilder(200)
//     .then((response) => {
//       console.log("Response : ", response);
//       return response.message;
//     })
//     .then((message) => {
//       console.log("Message : ", message);
//     })
//     .catch((err) => console.error("Caught Error : ", err));
//   console.log("END");
// }

// promiseConsumer();

const user = {
  name: "John",
};

user.name = "Jenny"; // Option 1

console.log(user.name); // Jenny

user = {
  // Option 2
  name: "Mary",
};

console.log(user.name);

const username = "Monica";

username = "Ross";

console.log(username);

const friends = ["Monica", "Ross", "Rachel"];

friends.push("Joey"); // ?

console.log(friends.length);

friends = ["Monica", "Ross", "Rachel", "Joey"];
