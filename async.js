const fs = require("fs");

// Function A → Read file
function f1() {
  //return new Promise((res, rej) => {
    fs.readFile("f3.txt", "utf-8", (err, data) => {
      if (err) {
        console.error(err);
        return;
        //rej("Error reading file: " + err);
      } else {
        console.log("\nFile read successfully");
        console.log(data);
        return data;
        //res(data); // pass data to next step
      }
    });
//});
}

// Function B → Write file
function f2(data) {
  //return new Promise((res, rej) => {
    fs.writeFile("output.txt", data, (err) => {
      if (err) {
        console.error(err);
        return;
        //rej("Error writing file: " + err);
      } else {
        console.log("\nFile written successfully");
        console.log(data);
        return;
        //res();
      }
    });
  //});
}

// Main controller function
async function main() {
  try {
    const data = f1(); // Step 1: Read                              //await f1()
    f2(data);          // Step 2: Write ONLY after read completes   //await f2(data)
    console.log("\nProcess completed successfully");
  } catch (error) {
    console.error(error);
  }
}

main();
 