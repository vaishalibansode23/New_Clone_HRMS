import { id, inject } from "inversify";
import {
  controller,
  httpDelete,
  httpGet,
  httpPatch,
  httpPost,
  request,
  response,
} from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { AssetService } from "./asset.service";
import { Request, Response } from "express";

@controller("/api/asset")
export class AssetController {
  constructor(@inject(TYPES.AssetService) private assetService: AssetService) {}

  //TODO: Get All Category
  @httpGet("/getcategory")
  async getAllCategory(req: Request, res: Response) {
    try {
      const result = await this.assetService.getAllCategory();
      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Add category
  @httpPost("/addcategory")
  async addCategory(@request() req: Request, @response() res: Response) {
    try {
      const result = await this.assetService.addCategory(req);
      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Delete Category
  @httpDelete("/deletecategory/:id")
  async deleteCategory(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const result = await this.assetService.deleteCategory(id);

      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Get All SubCategory
  @httpGet("/getsubcategory")
  async getAllSubCategory(@request() req: Request, @response() res: Response) {
    try {
      const result = await this.assetService.getAllSubCategory(req);
      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Get Only Available SubCategory
  @httpGet("/getavailable/:id")
  async getAvailableSubCategory(
    @request() req: Request,
    @response() res: Response
  ) {
    try {
      const id = req.params.id;
      const result = await this.assetService.getAvailableSubCategory(id);
      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Add SubCategory
  @httpPost("/addsubcategory")
  async addSubCategory(@request() req: Request, @response() res: Response) {
    try {
      const result = await this.assetService.addSubCategory(req);
      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Delete SubCategory
  @httpDelete("/deletesubcategory/:id")
  async deleteSubCategory(req: Request, res: Response) {
    try {
      const id = req.params.id;
      const result = await this.assetService.deleteSubCategory(id);
      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Request for Asset
  @httpPost("/assetrequest")
  async assetRequest(@request() req: Request, @response() res: Response) {
    try {
      const result = await this.assetService.assetRequest(req);

      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Get all asset or Pending
  //* When get asset by status then we pass status in endpoint query
  @httpGet("/getasset")
  async getPendingAssetRequests(
    @request() req: Request,
    @response() res: Response
  ) {
    try {
      const result = await this.assetService.getPendingAssetRequests(req);
      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Asset Request Respone
  @httpPatch("/updatestatus/:id")
  async assetStatusUpdate(@request() req: Request, @response() res: Response) {
    try {
      const id = req.params.id;
      const result = await this.assetService.assetStatusUpdate(id, req);

      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Asset Allocation
  @httpPost("/allocation")
  async assetAllocation(@request() req: Request, @response() res: Response) {
    try {
      const result = await this.assetService.assetAllocation(req);
      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      console.log("Error in controller :" + error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //
}
