// Dependency
import Router from 'express';

//Requirements
import authController from '../../controllers/auth.controller';
import authHandler from '../../controllers/middlewares/authHandler';


const routerV1: Router.Router = Router();

routerV1.post("/login", authController.login);

routerV1.post("/login/verify", authController.loginVerify);

routerV1.post("/truecaller/verify", authController.trueCallerVerify);

routerV1.post("/update-onboarding", authHandler.verifyToken, authController.updateOnboardingData);

routerV1.get("/onboarding-data", authController.getOnboardingData);

routerV1.post("/resend-otp", authController.login);

routerV1.post("/opened-at", authHandler.verifyToken, authController.openedAt);

routerV1.post("/optInForInvitation", authController.optInForInvitation);

export default routerV1;
