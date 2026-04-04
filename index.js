import express from "express";
import postsRouter from "./routes/posts.js";

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.use("/", postsRouter);

app.listen(port, () => {
 console.log(`Server is running at http://localhost:${port}`);
});