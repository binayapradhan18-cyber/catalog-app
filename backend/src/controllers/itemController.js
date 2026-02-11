import Item from '../models/Item.js';
import cloudinary from '../config/cloudinary.js';

/**
 * Helper: upload buffer to Cloudinary
 */
const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: 'catalog_items' },
            (error, result) => {
                if (error) reject(error);
                else resolve(result);
            }
        );
        stream.end(buffer);
    });
};

/**
 * Helper: delete image from Cloudinary using URL
 */
const deleteFromCloudinary = async (imageUrl) => {
    if (!imageUrl) return;

    // Extract public_id from URL
    // Example:
    // https://res.cloudinary.com/<cloud>/image/upload/v123/catalog_items/abc.jpg
    const parts = imageUrl.split('/');
    const filename = parts.pop().split('.')[0];
    const folder = parts.pop();
    const publicId = `${folder}/${filename}`;

    await cloudinary.uploader.destroy(publicId);
};

/**
 * CREATE ITEM (with image)
 * POST /api/items
 */
export const createItem = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Image is required' });
        }

        const uploadResult = await uploadToCloudinary(req.file.buffer);

        const item = await Item.create({
            title: req.body.title,
            description: req.body.description,
            price: req.body.price,
            imageUrl: uploadResult.secure_url
        });

        res.status(201).json(item);

    } catch (error) {
        console.error('Create Item Error:', error);
        res.status(500).json({ message: error.message });
    }
};

/**
 * GET ALL ITEMS
 * GET /api/items
 */
export const getItems = async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });
        res.json(items);
    } catch (error) {
        console.error('Get Items Error:', error);
        res.status(500).json({ message: error.message });
    }
};

/**
 * UPDATE ITEM (with optional image change)
 * PUT /api/items/:id
 */
export const updateItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        const body = req.body || {};

        console.log('Update Item Body:', JSON.stringify(body));

        // Update text fields safely
        if (body.title !== undefined) {
            item.title = body.title;
        }

        if (body.description !== undefined) {
            item.description = body.description;
        }

        if (body.price !== undefined) {
            item.price = body.price;
        }

        // If new image is uploaded
        if (req.file) {
            await deleteFromCloudinary(item.imageUrl);

            const uploadResult = await uploadToCloudinary(req.file.buffer);
            item.imageUrl = uploadResult.secure_url;
        }

        await item.save();
        res.json(item);

    } catch (error) {
        console.error('Update Item Error:', error);
        res.status(500).json({ message: error.message });
    }
};


/**
 * DELETE ITEM (also delete image)
 * DELETE /api/items/:id
 */
export const deleteItem = async (req, res) => {
    try {
        const item = await Item.findById(req.params.id);

        if (!item) {
            return res.status(404).json({ message: 'Item not found' });
        }

        await deleteFromCloudinary(item.imageUrl);
        await item.deleteOne();

        res.json({ message: 'Item deleted successfully' });

    } catch (error) {
        console.error('Delete Item Error:', error);
        res.status(500).json({ message: error.message });
    }
};
