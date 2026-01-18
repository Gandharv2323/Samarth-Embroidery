import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get dashboard stats (Admin)
export const getStats = async (req: any, res: Response) => {
    try {
        const [totalDesigns, activeDesigns] = await Promise.all([
            prisma.design.count(),
            prisma.design.count({ where: { status: 'ACTIVE' } })
        ]);

        res.json({
            totalDesigns,
            activeDesigns
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
};

// Get all designs (Public - with optional filters)
export const getDesigns = async (req: Request, res: Response) => {
    const { category, featured } = req.query;

    try {
        const where: any = { status: 'ACTIVE' };

        if (category && category !== 'All') {
            where.category = String(category);
        }

        if (featured === 'true') {
            where.featured = true;
        }

        const designs = await prisma.design.findMany({
            where,
            orderBy: { createdAt: 'desc' }
        });

        res.json(designs);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch designs' });
    }
};

// Create new design (Admin)
export const createDesign = async (req: any, res: Response) => {
    const { title, description, price, category, featured } = req.body;
    const thumbnailFile = req.files['thumbnail']?.[0];
    const galleryFiles = req.files['images'];

    try {
        const thumbnailPath = thumbnailFile ? `/uploads/${thumbnailFile.filename}` : null;
        const galleryPaths = galleryFiles ? galleryFiles.map((f: any) => `/uploads/${f.filename}`) : [];

        const design = await prisma.design.create({
            data: {
                title,
                description,
                price: price ? parseFloat(price) : 0,
                category,
                featured: featured === 'true',
                thumbnail: thumbnailPath,
                images: JSON.stringify(galleryPaths),
                status: 'ACTIVE'
            }
        });

        // Log action
        await prisma.systemLog.create({
            data: {
                action: 'CREATE_DESIGN',
                details: `Created design: ${title}`,
                adminId: req.user.id
            }
        });

        res.status(201).json(design);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to create design' });
    }
};

// Update design (Admin)
export const updateDesign = async (req: any, res: Response) => {
    const { id } = req.params;
    const { title, description, price, category, featured, status } = req.body;

    // Note: Image update logic can be complex (replacing vs adding). 
    // For simplicity MVP, we'll allow replacing thumbnail if uploaded.

    try {
        const data: any = {
            title,
            description,
            category,
            status
        };

        if (price !== undefined) data.price = parseFloat(price);
        if (featured !== undefined) data.featured = featured === 'true';

        // If new thumbnail uploaded
        if (req.files['thumbnail']?.[0]) {
            data.thumbnail = `/uploads/${req.files['thumbnail'][0].filename}`;
        }

        const design = await prisma.design.update({
            where: { id },
            data
        });

        res.json(design);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update design' });
    }
};

// Delete design (Admin)
export const deleteDesign = async (req: any, res: Response) => {
    const { id } = req.params;

    try {
        await prisma.design.delete({ where: { id } });

        await prisma.systemLog.create({
            data: {
                action: 'DELETE_DESIGN',
                details: `Deleted design ${id}`,
                adminId: req.user.id
            }
        });

        res.json({ message: 'Design deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete design' });
    }
};
