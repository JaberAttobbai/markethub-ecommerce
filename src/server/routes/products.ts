import { Router } from 'express';

const router = Router();

// Define routes here
router.get('/', (req, res) => {
  res.json({ message: 'Products route working' });
});

export default router;