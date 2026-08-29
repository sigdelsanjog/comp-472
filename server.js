import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const port = process.env.PORT || 3000;
const root = path.dirname(fileURLToPath(import.meta.url));

app.use(express.static(path.join(root, "dist")));
app.get("/{*splat}", (_request, response) => {
  response.sendFile(path.join(root, "dist", "index.html"));
});

app.listen(port, () => {
  console.log(`AI at Kathmandu University is running on port ${port}`);
});
