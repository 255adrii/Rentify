import { Router } from 'express';
import * as controlador from '../controladores/alquileres.js';
import { comprobarId, metodoNoPermitido } from '../http.js';

const router = Router({ strict: true, caseSensitive: true });
router.param('id', comprobarId);

router.get('/', controlador.listar);
router.get('/:id', controlador.obtener);
router.post('/', controlador.crear);
router.put('/:id', controlador.editar);
router.delete('/:id', controlador.eliminar);
router.all(['/', '/:id'], metodoNoPermitido);

export default router;
