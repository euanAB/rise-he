export function databasePrompt(reason: "missing" | "unreachable") {
  if (reason === "missing") {
    return "Connect Postgres to store these notes. On the server, set DATABASE_URL to postgresql://riseadmin:PASSWORD@127.0.0.1:5432/risehe and restart the app."
  }
  return "Postgres is configured, but this app could not reach it. Check that the database is running and DATABASE_URL uses 127.0.0.1:5432."
}
