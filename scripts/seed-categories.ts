import { Request, Response, Router } from 'express';
import Category from '../models/Category'; // Adjust path and extension

const router = Router();

router.post('/api/categories', async (req: Request, res: Response) => {
  try {
    // 1. Optional: Clear existing data (Note: If this runs, it should prevent 409s, 
    // but if it fails or doesn't clear soft-deletes, ordered: false handles it).
    await Category.deleteMany({});

    // // 2. Define the items you want to seed
    // // FIX: Changed slug from "electronics" to "clothes" to match the name.
    // const categoriesToSeed = [
    //   { name: "Clothes", slug: "clothes", sortOrder: 2 },
    //   { name: "Books", slug: "books", sortOrder: 3 }
    // ];

    // // 3. Insert into MongoDB
    // // FIX: { ordered: false } ensures MongoDB skips duplicates and inserts everything else!
    // const seededData = await Category.insertMany(categoriesToSeed, { ordered: false });

    // 4. Return success response
    res.status(201).json({
      message: 'Database seeded successfully via Postman!',
      count: seededData.length,
      data: seededData
    });
  } catch (error: any) {
    // If it's a duplicate key error (code 11000), some items might have still succeeded
    if (error.code === 11000) {
      return res.status(201).json({
        message: 'Seeding completed with some duplicates skipped.',
        insertedCount: error.result?.nInserted || 0,
        errors: error.writeErrors?.map((e: any) => e.errmsg)
      });
    }

    // Safely extract error message from unknown type
    let errorMessage = 'An unknown error occurred';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    
    res.status(500).json({ message: 'Seeding failed', error: errorMessage });
  }
});

export default router;