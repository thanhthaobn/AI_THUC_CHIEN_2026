import http from "node:http";
import { handleRequest } from "./app.js";

const port = Number(process.env.PORT ?? 8080);
const server = http.createServer(handleRequest);

server.listen(port, () => {
  console.log(`Team Website BE API running at http://localhost:${port}`);
});
