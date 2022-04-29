// Dependency
import Router from 'express';
//Requirements
import authHandler from '../../controllers/middlewares/authHandler';
import referralController from '../../controllers/referral.controller';

const routerV1: Router.Router = Router();

routerV1.get('/getReferralDetails', authHandler.verifyToken, referralController.getReferralDetails);

routerV1.post('/depositHandler', authHandler.verifyToken, referralController.despositHandler);

routerV1.get('/getTotalReferralAmount', authHandler.verifyToken, referralController.getTotalReferralAmount);

routerV1.post('/verifyReferralKey', authHandler.verifyToken, referralController.verifyReferralKey);

export default routerV1;
