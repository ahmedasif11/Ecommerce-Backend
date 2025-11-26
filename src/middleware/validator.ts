import { body, param, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';
import { AppError } from './errorHandler';

export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    throw new AppError(errors.array()[0].msg, 400);
  }
  next();
};

// Voucher validators
export const validateCreateVoucher = [
  body('discountType')
    .custom((value) => {
      if (typeof value !== 'string') {
        throw new Error('Discount type must be a string');
      }
      const trimmed = value.trim().toLowerCase();
      if (!['percentage', 'fixed'].includes(trimmed)) {
        throw new Error('Discount type must be either "percentage" or "fixed"');
      }
      return true;
    }),
  body('discountValue')
    .isFloat({ min: 0 })
    .withMessage('Discount value must be a positive number'),
  body('expirationDate')
    .isISO8601()
    .withMessage('Expiration date must be a valid ISO 8601 date')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('Expiration date must be in the future');
      }
      return true;
    }),
  body('usageLimit')
    .isInt({ min: 1 })
    .withMessage('Usage limit must be a positive integer'),
  body('minOrderValue')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Minimum order value must be a positive number'),
  body('code')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Code must be between 3 and 50 characters'),
  validate
];

export const validateUpdateVoucher = [
  param('id').isMongoId().withMessage('Invalid voucher ID'),
  body('discountType')
    .optional()
    .custom((value) => {
      if (value !== undefined && value !== null) {
        if (typeof value !== 'string') {
          throw new Error('Discount type must be a string');
        }
        const trimmed = value.trim().toLowerCase();
        if (!['percentage', 'fixed'].includes(trimmed)) {
          throw new Error('Discount type must be either "percentage" or "fixed"');
        }
      }
      return true;
    }),
  body('discountValue')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Discount value must be a positive number'),
  body('expirationDate')
    .optional()
    .isISO8601()
    .withMessage('Expiration date must be a valid ISO 8601 date'),
  body('usageLimit')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Usage limit must be a positive integer'),
  body('minOrderValue')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Minimum order value must be a positive number'),
  validate
];

export const validateVoucherId = [
  param('id').isMongoId().withMessage('Invalid voucher ID'),
  validate
];

// Promotion validators
export const validateCreatePromotion = [
  body('discountType')
    .custom((value) => {
      if (typeof value !== 'string') {
        throw new Error('Discount type must be a string');
      }
      const trimmed = value.trim().toLowerCase();
      if (!['percentage', 'fixed'].includes(trimmed)) {
        throw new Error('Discount type must be either "percentage" or "fixed"');
      }
      return true;
    }),
  body('discountValue')
    .isFloat({ min: 0 })
    .withMessage('Discount value must be a positive number'),
  body('expirationDate')
    .isISO8601()
    .withMessage('Expiration date must be a valid ISO 8601 date')
    .custom((value) => {
      if (new Date(value) <= new Date()) {
        throw new Error('Expiration date must be in the future');
      }
      return true;
    }),
  body('usageLimit')
    .isInt({ min: 1 })
    .withMessage('Usage limit must be a positive integer'),
  body('eligibleCategories')
    .optional()
    .isArray()
    .withMessage('Eligible categories must be an array'),
  body('eligibleCategories.*')
    .optional()
    .isMongoId()
    .withMessage('Each eligible category must be a valid MongoDB ID'),
  body('eligibleItems')
    .optional()
    .isArray()
    .withMessage('Eligible items must be an array'),
  body('eligibleItems.*')
    .optional()
    .isMongoId()
    .withMessage('Each eligible item must be a valid MongoDB ID'),
  body('code')
    .optional()
    .isString()
    .trim()
    .isLength({ min: 3, max: 50 })
    .withMessage('Code must be between 3 and 50 characters'),
  validate
];

export const validateUpdatePromotion = [
  param('id').isMongoId().withMessage('Invalid promotion ID'),
  body('discountType')
    .optional()
    .custom((value) => {
      if (value !== undefined && value !== null) {
        if (typeof value !== 'string') {
          throw new Error('Discount type must be a string');
        }
        const trimmed = value.trim().toLowerCase();
        if (!['percentage', 'fixed'].includes(trimmed)) {
          throw new Error('Discount type must be either "percentage" or "fixed"');
        }
      }
      return true;
    }),
  body('discountValue')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Discount value must be a positive number'),
  body('expirationDate')
    .optional()
    .isISO8601()
    .withMessage('Expiration date must be a valid ISO 8601 date'),
  body('usageLimit')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Usage limit must be a positive integer'),
  body('eligibleCategories')
    .optional()
    .isArray()
    .withMessage('Eligible categories must be an array'),
  body('eligibleItems')
    .optional()
    .isArray()
    .withMessage('Eligible items must be an array'),
  validate
];

export const validatePromotionId = [
  param('id').isMongoId().withMessage('Invalid promotion ID'),
  validate
];

// Order validators
export const validateApplyDiscount = [
  body('userId')
    .isMongoId()
    .withMessage('User ID must be a valid MongoDB ID'),
  body('items')
    .isArray({ min: 1 })
    .withMessage('Items must be a non-empty array'),
  body('items.*.productId')
    .isMongoId()
    .withMessage('Each product ID must be a valid MongoDB ID'),
  body('items.*.category')
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Category is required for each item'),
  body('items.*.price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number for each item'),
  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer for each item'),
  body('voucherCode')
    .optional()
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Voucher code must be a non-empty string'),
  body('promotionCodes')
    .optional()
    .isArray()
    .withMessage('Promotion codes must be an array'),
  body('promotionCodes.*')
    .optional()
    .isString()
    .trim()
    .notEmpty()
    .withMessage('Each promotion code must be a non-empty string'),
  validate
];


