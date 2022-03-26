// Dependency
import Router from 'express';

//Requirements
import profileController from '../../controllers/profile.controller';
import authHandler from '../../controllers/middlewares/authHandler';

const routerV1: Router.Router = Router();

routerV1.get('/user', authHandler.verifyToken, profileController.getUserById);
routerV1.get('/logout', authHandler.invalidateToken, profileController.logout);
routerV1.patch('/deviceToken', authHandler.verifyToken, profileController.updateDeviceToken);
routerV1.post('/notificationToken', authHandler.verifyToken, profileController.updateNotificationToken);
routerV1.post('/', authHandler.verifyToken, profileController.updateProfile);

export default routerV1;
