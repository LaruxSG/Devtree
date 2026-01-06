import { Router } from 'express';
import { body } from 'express-validator';
import { createrAccount, login } from './handlers';
import { handleInputErrors } from './middleware/validation';

const router = Router();

//** Autentificador y registro */
router.post('/auth/register',
    body('handle')
        .notEmpty()
        .withMessage('El Handle no puede estar vacio'),
    body('name')
        .notEmpty()
        .withMessage('El Nombre no puede estar vacio'),
    body('email')
        .isEmail()
        .withMessage('E-mail no valido'),
    body('password')
        .isLength({ min: 8 })
        .withMessage('El Password tiene que tener al menos 8 caracteres'),
    handleInputErrors,
    createrAccount)

router.post('/auth/login',
    body('email')
        .isEmail()
        .withMessage('E-mail no valido'),
    body('password')
        .notEmpty()
        .withMessage('El Password es obligatorio'),
    handleInputErrors,
    login
)


export default router;