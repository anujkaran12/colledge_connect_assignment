import { connect } from "mongoose";

connect(process.env.MONGO_URL as string, {
  dbName: "task",
})
  .then(() => console.log("DB connected successfully"))
  .catch((err) => console.log("DB error:", err));
