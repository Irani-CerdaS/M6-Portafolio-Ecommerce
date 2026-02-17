import { Router }from 'express';

const router = Router();

router.get('/', (req, resp) => {
    resp.send('Ruta ventas');
});

export default router;