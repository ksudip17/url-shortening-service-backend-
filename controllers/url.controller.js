import Url from "../models/url.model.js";
import {nanoid} from "nanoid";

export const shortenUrl = async (req, res, next) => {
    try {
        const { originalUrl } = req.body;

        if (!originalUrl) {
            const error = new Error('Original URL is required in the request body');
            error.statusCode=400;
            throw error;
        }

        const existingUrl = await Url.findOne({ originalUrl });

        if (existingUrl) {
            res.status(200).json({
                success:true,
                message:'Url already shortened',
                data:existingUrl
            });
        }

        const shortCode = nanoid(6);

        const newUrl = await Url.create({
            originalUrl,
            shortCode,
        });

        res.status(201).json({
            success:true,
            data:newUrl,
        });
    } catch (error) {
        next(error)
    }
}

export const getAllUrls = async (req, res, next) => {
    try {
    const allUrls = await Url.find();

    res.status(200).json({
        success:true,
        data:allUrls
    });

    } catch (error) {
        next(error);
    }
}

export const getUrl = async (req, res, next) => {
    try {
    const { shortCode }  = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
        const error = new Error('Url not found in the database');
        error.statusCode=404;
        throw error
    }

    url.accessCount++;
    await url.save();


    res.status(200).json({
        success:true,
        message:'url found successfully',
        data:url,
    })

    } catch (error) {
        next(error);
    }
}

export const updateUrl = async (req, res, next) => {
    try {
    const { shortCode } = req.params;
    const updatedUrl = await Url.findOneAndUpdate( {shortCode}, req.body, {new:true} );

        if (!updateUrl) {
            const error = new Error('url is not found in the database');
            error.statusCode=404;
            throw error;
        }

        res.status(200).json({
            success:true,
            message:'url updated successfully',
            data:updateUrl
        });
    } catch (error) {
        next(error);
    }
}

export const deleteUrl = async (req, res, next) => {
    try {
        const { shortCode } = req.params;
        const deleteUrl = await Url.findOneAndDelete({ shortCode });

        if (!deleteUrl) {
            const error = new Error('Url not found in the database');
            error.statusCode=404;
            throw error;
        }

        res.status(200).json({
            success:true,
            message:'Url has been deleted successfully.'
        });

    } catch (error) {
        next(error);
    }
};