// Dependency
import Router from 'express';
import auth from './auth';
import module from './module';
// Requirements
import profile from './profile';
import referral from './referral';

const routerV1: Router.Router = Router();

routerV1.use("/auth", auth);
routerV1.use("/profile", profile);
routerV1.use("/module", module);
routerV1.use("/referral", referral);

export default routerV1;