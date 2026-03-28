
import mongoose from 'mongoose';

const url = 'http://localhost:8000';

// Receive file in memory, then stream it into GridFS
export const uploadImage = async (req, res) => {
    if (!req.file) {
        return res.status(404).json({ msg: 'file not found' });
    }

    try {
        const db = mongoose.connection.db;
        const bucket = new mongoose.mongo.GridFSBucket(db, {
            bucketName: 'photos',
        });

        const uploadStream = bucket.openUploadStream(
            `${Date.now()}-blog-${req.file.originalname}`,
            {
                contentType: req.file.mimetype,
                metadata: { uploadedBy: 'user' },
            }
        );

        uploadStream.end(req.file.buffer);

        uploadStream.on('error', (err) => {
            console.error('GridFS upload error', err);
            res.status(500).json({ msg: 'upload error', error: err.message });
        });

        uploadStream.on('finish', () => {
            const imageUrl = `${url}/file/${uploadStream.id}`;
            res.status(200).json(imageUrl);
        });
    } catch (err) {
        console.error('Unexpected error uploading image', err);
        res.status(500).json({ msg: 'server error', error: err.message });
    }
};

// Retrieve file by id from GridFS
export const getImage = (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ msg: 'missing file id' });
    }

    try {
        const db = mongoose.connection.db;
        const bucket = new mongoose.mongo.GridFSBucket(db, {
            bucketName: 'photos',
        });

        const _id = new mongoose.Types.ObjectId(id);
        const downloadStream = bucket.openDownloadStream(_id);

        // Set content type when file metadata is available
        downloadStream.on('file', (fileDoc) => {
            if (fileDoc.contentType) {
                res.set('Content-Type', fileDoc.contentType);
            }
        });

        downloadStream.on('error', (err) => {
            console.error('GridFS download error', err);
            if (!res.headersSent) {
                res.status(404).json({ msg: 'file not found' });
            } else {
                res.end();
            }
        });

        downloadStream.pipe(res);
    } catch (err) {
        console.error('Invalid file id', err);
        res.status(400).json({ msg: 'invalid id' });
    }
};

export default uploadImage;