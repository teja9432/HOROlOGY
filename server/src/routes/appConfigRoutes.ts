import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.json({
    min_supported_version: '2.0',
    force_update: false,
    store_url: 'https://play.google.com/store/apps/details?id=com.horology.app',
  });
});

export default router;
