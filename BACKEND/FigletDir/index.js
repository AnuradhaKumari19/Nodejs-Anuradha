const figlet = require("figlet");

figlet("Hello World!!", function (err, data) { // Hello World ki jagahe koi bhi text likh sakte hai // Hello Anuradha
  if (err) {
    console.log("Something went wrong...");
    console.dir(err);
    return;
  }
  console.log(data);
});