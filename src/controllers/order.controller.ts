import { Request, Response } from 'express';
import { OrderService } from '../services/order.service';
import { asyncHandler } from '../middleware/errorHandler';
import { ApiResponse } from '../types';

export class OrderController {
  static applyDiscounts = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const order = await OrderService.applyDiscounts(req.body);
    
    const response: ApiResponse = {
      success: true,
      message: 'Order created with discounts applied successfully',
      data: order
    };
    
    res.status(201).json(response);
  });

  static getUserOrders = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const userId = req.params.userId || req.query.userId as string;
    
    if (!userId) {
      res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
      return;
    }
    
    const orders = await OrderService.getUserOrders(userId);
    
    const response: ApiResponse = {
      success: true,
      message: 'Orders retrieved successfully',
      data: orders
    };
    
    res.status(200).json(response);
  });

  static getOrderById = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const order = await OrderService.getOrderById(req.params.id);
    
    if (!order) {
      res.status(404).json({
        success: false,
        message: 'Order not found'
      });
      return;
    }
    
    const response: ApiResponse = {
      success: true,
      message: 'Order retrieved successfully',
      data: order
    };
    
    res.status(200).json(response);
  });

  static getAllOrders = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    const orders = await OrderService.getAllOrders();
    
    const response: ApiResponse = {
      success: true,
      message: 'All orders retrieved successfully',
      data: orders
    };
    
    res.status(200).json(response);
  });
}


