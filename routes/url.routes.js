import { Router } from "express";
import {deleteUrl, getAllUrls, getUrl, shortenUrl, updateUrl} from "../controllers/url.controller.js";

const urlRouter = Router();

urlRouter.post('/shorten', shortenUrl);

urlRouter.get('/', getAllUrls);

urlRouter.get('/shorten/:shortCode', getUrl);

urlRouter.put('/shorten/:shortCode/edit', updateUrl);

urlRouter.delete('/shorten/:shortCode/', deleteUrl);


export default urlRouter;