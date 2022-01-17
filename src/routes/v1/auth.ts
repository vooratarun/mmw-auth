// Dependency
import Router from 'express';

//Requirements
import authController from '../../controllers/auth.controller';


const routerV1: Router.Router = Router();

routerV1.post("/login", authController.login);

routerV1.post("/login/verify", authController.loginVerify);

export default routerV1;
