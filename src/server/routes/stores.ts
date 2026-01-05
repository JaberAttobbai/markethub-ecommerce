import { Router } from 'express';

const router = Router();

// Define routes here
router.get('/', (req, res) => {
  res.json({ message: 'Stores route working' });
});

export default router;