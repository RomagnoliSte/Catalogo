import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { GetProductsUseCase } from '../../application/use-cases/GetProductsUseCase.js';
import { GetProductByIdUseCase } from '../../application/use-cases/GetProductByIdUseCase.js';
import { GetCategoriesUseCase } from '../../application/use-cases/GetCategoriesUseCase.js';
import { GetBrandsUseCase } from '../../application/use-cases/GetBrandsUseCase.js';
import { GetVehicleFiltersUseCase } from '../../application/use-cases/GetVehicleFiltersUseCase.js';
import { ProductProviderFactory } from '../../infrastructure/providers/ProductProviderFactory.js';
import { AppError } from '../middlewares/errorMiddleware.js';

const productQuerySchema = z.object({
  search: z.string().optional(),
  category: z.union([z.string(), z.array(z.string())]).optional(),
  brand: z.union([z.string(), z.array(z.string())]).optional(),
  application: z.string().optional(),
  vehicleMake: z.string().optional(),
  vehicleModel: z.string().optional(),
  vehicleEngine: z.string().optional(),
  vehicleYear: z.string().optional(),
  sortBy: z.enum(['relevance', 'price_asc', 'price_desc', 'name']).optional(),
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().optional(),
});

export class ProductController {
  private getProductsUseCase: GetProductsUseCase;
  private getProductByIdUseCase: GetProductByIdUseCase;
  private getCategoriesUseCase: GetCategoriesUseCase;
  private getBrandsUseCase: GetBrandsUseCase;
  private getVehicleFiltersUseCase: GetVehicleFiltersUseCase;

  constructor() {
    const provider = ProductProviderFactory.getProvider();
    this.getProductsUseCase = new GetProductsUseCase(provider);
    this.getProductByIdUseCase = new GetProductByIdUseCase(provider);
    this.getCategoriesUseCase = new GetCategoriesUseCase(provider);
    this.getBrandsUseCase = new GetBrandsUseCase(provider);
    this.getVehicleFiltersUseCase = new GetVehicleFiltersUseCase(provider);
  }

  public getProducts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = productQuerySchema.safeParse(req.query);
      if (!parsed.success) {
        throw new AppError(`Parâmetros de busca inválidos: ${parsed.error.message}`, 400);
      }

      const result = await this.getProductsUseCase.execute(parsed.data);
      res.json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  public getProductById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const paramId = req.params.id;
      const id = Array.isArray(paramId) ? paramId[0] : paramId;
      if (!id) {
        throw new AppError('O identificador do produto é obrigatório.', 400);
      }

      const product = await this.getProductByIdUseCase.execute(id);
      if (!product) {
        throw new AppError('Produto não encontrado.', 404);
      }

      res.json({
        success: true,
        data: product,
      });
    } catch (error) {
      next(error);
    }
  };

  public getCategories = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const categories = await this.getCategoriesUseCase.execute();
      res.json({
        success: true,
        data: categories,
      });
    } catch (error) {
      next(error);
    }
  };

  public getBrands = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const brands = await this.getBrandsUseCase.execute();
      res.json({
        success: true,
        data: brands,
      });
    } catch (error) {
      next(error);
    }
  };

  public getVehicles = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const vehicles = await this.getVehicleFiltersUseCase.execute();
      res.json({
        success: true,
        data: vehicles,
      });
    } catch (error) {
      next(error);
    }
  };
}
