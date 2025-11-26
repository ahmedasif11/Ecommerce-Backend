import { Request, Response } from 'express';
import { PromotionService } from '../services/promotion.service';
import { asyncHandler } from '../middleware/errorHandler';
import { ApiResponse } from '../types';

export class PromotionController {
  static createPromotion = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const promotion = await PromotionService.createPromotion(req.body);
    
    const response: ApiResponse = {
      success: true,
      message: 'Promotion created successfully',
      data: promotion
    };
    
    res.status(201).json(response);
  });

  static getPromotions = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const isActive = req.query.isActive === 'true' ? true : req.query.isActive === 'false' ? false : undefined;
    const promotions = await PromotionService.getPromotions({ isActive });
    
    const response: ApiResponse = {
      success: true,
      message: 'Promotions retrieved successfully',
      data: promotions
    };
    
    res.status(200).json(response);
  });

  static getPromotionById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const promotion = await PromotionService.getPromotionById(req.params.id);
    
    if (!promotion) {
      res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      message: 'Promotion retrieved successfully',
      data: promotion
    };
    
    res.status(200).json(response);
  });

  static updatePromotion = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const promotion = await PromotionService.updatePromotion(req.params.id, req.body);
    
    if (!promotion) {
      res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      message: 'Promotion updated successfully',
      data: promotion
    };
    
    res.status(200).json(response);
  });

  static deletePromotion = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const deleted = await PromotionService.deletePromotion(req.params.id);
    
    if (!deleted) {
      res.status(404).json({
        success: false,
        message: 'Promotion not found'
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      message: 'Promotion deleted successfully'
    };
    
    res.status(200).json(response);
  });
}


