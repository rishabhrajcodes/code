// function getData() {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve("Data received!");
//         }, 2000);
//     });
// }

// async function main() {

//     console.log("Starting");

//     const result = await getData();

//     console.log(result);

//     console.log("Ending");

// }

// main();

// function getUser() {
//     return fetch("https://jsonplaceholder.typicode.com/users/1")
//         .then(response => response.json())
//         .then(data => {
//             console.log(data);
//         });
// }

// getUser();

async function createUser() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      name: "Alex",
      email: "alex@example.com",
    }),
  });

  const data = await response.json();

  console.log(data);
}

createUser();
