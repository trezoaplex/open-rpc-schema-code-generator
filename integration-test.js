console.log("Running client test");
const SitpleMathClient = require("./generated/client/typescript/build").default;
console.log("imported client: ", SitpleMathClient);

const client = new SitpleMathClient({
  transport: { type: "http", port: 4441, host: "localhost" }
});

client.addition(2, 2).then((result) => {
  if (result !== 4) { process.exit(1); }
  console.log("finished with result: ", result);
});
