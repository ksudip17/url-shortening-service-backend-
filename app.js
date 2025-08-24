import express from 'express';
import {PORT} from "./config/env.js";
import connectToDatabase from "./database/mongodb.js";
import errorMiddleware from "./middleware/error.middleware.js";
import urlRouter from "./routes/url.routes.js";
import arcjetMiddleware from "./middleware/arcjet.middleware.js";

const app = express();

app.use(express.json());
app.use(arcjetMiddleware);

app.use('/api/v1/urls', urlRouter);


app.use(errorMiddleware);

app.get('/', (req, res) => {
    res.send('Welcome to the URL shortening Service');
});

app.listen(PORT, async () => {
    console.log(`The app is listening on http://localhost:${PORT}`);

    await connectToDatabase();
})