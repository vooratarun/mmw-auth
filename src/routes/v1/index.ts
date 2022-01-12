// Dependency
import Router from 'express';

// Requirements
import profile from './profile';
import module from './module';
import auth from './auth';

const routerV1: Router.Router = Router();

routerV1.use("/auth", auth);
routerV1.use("/profile", profile);
routerV1.use("/module", module);

export default routerV1;