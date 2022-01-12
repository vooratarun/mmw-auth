// Dependency
import Router from 'express';

//Requirements
import moduleController from '../../controllers/module.controller';

const routerV1: Router.Router = Router();

routerV1.post("/sendMail", moduleController.sendMail);

export default routerV1;