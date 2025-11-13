const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

const data = [
  "This is first chunk",
  "This is second chunk",
  "This is third chunk",
  "This is fourth chunk",
];

app.get("/sse", async (req, res) => {
  const headers = {
    "Content-Type": "text/event-stream",
    Connection: "keep-alive",
    "Cache-Control": "no-cache",
  };

  res.writeHead(200, headers);
  res.write("data: The connection is established \n\n");

  for (const chunk of data) {
    await new Promise((resolve) => {
      setTimeout(() => {
        res.write("data: " + chunk + "\n\n");
        resolve();
      }, 1000);
    });
  }

  res.write("data: All chunks sent\n\n");
  res.end();
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
