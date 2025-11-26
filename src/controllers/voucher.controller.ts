import { Request, Response } from 'express';
import { VoucherService } from '../services/voucher.service';
import { asyncHandler } from '../middleware/errorHandler';
import { ApiResponse } from '../types';

export class VoucherController {
  static createVoucher = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const voucher = await VoucherService.createVoucher(req.body);
    
    const response: ApiResponse = {
      success: true,
      message: 'Voucher created successfully',
      data: voucher
    };
    
    res.status(201).json(response);
  });

  static getVouchers = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const isActive = req.query.isActive === 'true' ? true : req.query.isActive === 'false' ? false : undefined;
    const vouchers = await VoucherService.getVouchers({ isActive });
    
    const response: ApiResponse = {
      success: true,
      message: 'Vouchers retrieved successfully',
      data: vouchers
    };
    
    res.status(200).json(response);
  });

  static getVoucherById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const voucher = await VoucherService.getVoucherById(req.params.id);
    
    if (!voucher) {
      res.status(404).json({
        success: false,
        message: 'Voucher not found'
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      message: 'Voucher retrieved successfully',
      data: voucher
    };
    
    res.status(200).json(response);
  });

  static updateVoucher = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const voucher = await VoucherService.updateVoucher(req.params.id, req.body);
    
    if (!voucher) {
      res.status(404).json({
        success: false,
        message: 'Voucher not found'
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      message: 'Voucher updated successfully',
      data: voucher
    };
    
    res.status(200).json(response);
  });

  static deleteVoucher = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const deleted = await VoucherService.deleteVoucher(req.params.id);
    
    if (!deleted) {
      res.status(404).json({
        success: false,
        message: 'Voucher not found'
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      message: 'Voucher deleted successfully'
    };
    
    res.status(200).json(response);
  });
}


