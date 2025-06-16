import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { AssetRepo } from "./asset.repo";
import { Request } from "express";

@injectable()
export class AssetService {
  constructor(@inject(TYPES.AssetRepo) private assetRepo: AssetRepo) {}

  //TODO: Get All Category
  async getAllCategory() {
    const result = await this.assetRepo.getAllCategory();
    return result;
  }

  //TODO: Add category
  async addCategory(req: Request) {
    const result = await this.assetRepo.addCategory(req);
    return result;
  }

  //TODO: Delete Category
  async deleteCategory(id: string) {
    const result = await this.assetRepo.deleteCategory(id);

    return result;
  }

  //TODO: Get All SubCategory
  async getAllSubCategory(req: Request) {
    const result = await this.assetRepo.getAllSubCategory(req);
    return result;
  }

  //TODO: Get Only Available SubCategory
  async getAvailableSubCategory(id: any) {
    const result = await this.assetRepo.getAvailableSubCategory(id);
    return result;
  }

  //TODO: Add SubCategory
  async addSubCategory(req: Request) {
    const result = await this.assetRepo.addSubCategory(req);
    return result;
  }

  //TODO: Delete SubCategory
  async deleteSubCategory(id: string) {
    const result = await this.assetRepo.deleteSubCategory(id);

    return result;
  }

  // //TODO: Request for Asset
  async assetRequest(req: Request) {
    const result = await this.assetRepo.assetRequest(req);
    return result;
  }

  //TODO: Get Pending Asset Requests
  async getPendingAssetRequests(req: Request) {
    const result = await this.assetRepo.getPendingAssetRequests(req);
    return result;
  }

  //TODO: Asset Request Respone
  async assetStatusUpdate(id: any, req: Request) {
    const result = await this.assetRepo.assetStatusUpdate(id, req);

    if (result.status === 200) {
      if (result.data?.status === "Reject") {
        return result;
      }

      const updateSubCategory = await this.assetRepo.updateSubCategory(
        result.trackingId
      );
      return result;
    }
    return result;
  }

  //TODO: Asset Allocation
  async assetAllocation(req: Request) {
    const result = await this.assetRepo.assetAllocation(req);
    return result;
  }
}
