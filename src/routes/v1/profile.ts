// Dependency
import Router from 'express';

//Requirements
import profileController from '../../controllers/profile.controller';
import authHandler from '../../controllers/middlewares/authHandler';
import errorHandler from '../../controllers/middlewares/errorHandler';

const routerV1: Router.Router = Router();


routerV1.get('/user/',authHandler.verifytoken, errorHandler.catchErrors(profileController.getUserById));

export default routerV1;
