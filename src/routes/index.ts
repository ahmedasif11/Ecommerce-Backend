import { Router } from 'express';
import voucherRoutes from './voucher.routes';
import promotionRoutes from './promotion.routes';
import orderRoutes from './order.routes';

const router = Router();

router.use('/vouchers', voucherRoutes);
router.use('/promotions', promotionRoutes);
router.use('/orders', orderRoutes);

export default router;


