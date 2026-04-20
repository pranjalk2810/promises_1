const fs = require("fs");

function f1(callback) {
  fs.readFile("f1.txt", "utf-8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("Read done");
    callback(data); // pass data to next step
    console.log("Data which was read: ", data);
  });
}
console.log("\n");
function f2(data) {
  fs.writeFile("output.txt", data, (err) => {
    if (err) {
      console.error(err);
      return;
    }
    console.log("\nWrite done");
    console.log("Data which was written: ", data);
  });
}

// Main
function main() {
  f1((data) => {
    f2(data); // runs only after f1 completes
  });
}

main();