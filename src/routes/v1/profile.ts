// Dependency
import Router from 'express';

//Requirements
import profileController from '../../controllers/profile.controller';
import authController from '../../controllers/middlewares/authHandler';

const routerV1: Router.Router = Router();

routerV1.get('/user', authController.verifyToken, profileController.getUserById);
routerV1.get('/logout', authController.invalidateToken, profileController.logout);
routerV1.patch('/deviceToken', authController.verifyToken, profileController.updateDeviceToken)

export default routerV1;