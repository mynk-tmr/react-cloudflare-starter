import { createApp } from "./app.module";

const app = createApp();

app.get("/health", () => {
  return new Response(JSON.stringify({ status: "ok" }), {
    headers: { "Content-Type": "application/json" },
  });
});

export default app;
