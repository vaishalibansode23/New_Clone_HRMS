import { injectable } from "inversify";
import { AssetCategory } from "./assetCategory.model";
import { Request } from "express";
import { AssetSubCategory } from "./assetSubCategory.model";
import { AssetAssign } from "./assetAssign.model";

@injectable()
export class AssetRepo {
  //TODO: Get All Category
  async getAllCategory() {
    try {
      const getCategories = await AssetCategory.find();
      if (!getCategories || getCategories.length === 0) {
        return { status: 404, message: "No records" };
      }
      return {
        status: 200,
        message: "Record fetch successfully",
        data: getCategories,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Add category
  async addCategory(req: Request) {
    try {
      const { name } = req.body;

      const categoryExit = await AssetCategory.findOne({ name: name });

      if (categoryExit) {
        return { status: 409, message: "Category already exit" };
      }

      const saveCategory = new AssetCategory({
        name: name,
      });

      const newCategory = await saveCategory.save();

      return {
        status: 201,
        message: "Category created successfully",
        data: newCategory,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Delete Category
  async deleteCategory(id: string) {
    try {
      const deleteCategory = await AssetCategory.findById({ _id: id });

      if (deleteCategory) {
        await AssetCategory.deleteOne();
        return {
          status: 200,
          message: "Category delete successfully",
          data: deleteCategory,
        };
      }

      return {
        status: 404,
        message: "Category not exit",
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Get All SubCategory
  async getAllSubCategory(req: Request) {
    try {
      const { name } = req.body;
      //onsole.log(name);

      const getCategories = await AssetCategory.findOne({ name: name });
      if (!getCategories) {
        return { status: 404, message: "No category found" };
      }
      const assetCategoryId = getCategories._id;
      //console.log(assetCategoryId);

      const getSubCategories = await AssetSubCategory.find({
        assetCategoryId: assetCategoryId,
      });
      //console.log(getSubCategories);

      if (!getSubCategories || getSubCategories.length === 0) {
        return { status: 404, message: "No records" };
      }
      return {
        status: 200,
        message: "Record fetch successfully",
        data: getSubCategories,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Get Only Available SubCategory
  async getAvailableSubCategory(id: any) {
    try {
      const getSubcategory = await AssetSubCategory.find({
        assetCategoryId: id,
      });
      // console.log(getSubcategory);

      const availableSubCategory = getSubcategory.filter(
        (assetSubCategory) => assetSubCategory.status === "Available"
      );
      console.log(availableSubCategory);

      if (availableSubCategory.length === 0) {
        return { status: 404, message: "No records" };
      }

      return {
        status: 200,
        message: "Available SubCategory",
        data: availableSubCategory,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Add SubCategory
  async addSubCategory(req: Request) {
    try {
      const { id, name, desc, trackingId, purchaseDate, expiryDate, status } =
        req.body;
      // Check for duplicate trackingId
      const existingSubCategory = await AssetSubCategory.findOne({
        trackingId: trackingId,
      });
      if (existingSubCategory) {
        return {
          status: 409,
          message: "Sub-Category with this trackingId already exists",
        };
      }
      const saveSubCategory = new AssetSubCategory({
        assetCategoryId: id,
        name: name,
        desc: desc,
        trackingId: trackingId,
        purchaseDate: purchaseDate,
        expiryDate: expiryDate,
        status: status,
      });

      const newSubCategory = await saveSubCategory.save();

      return {
        status: 201,
        message: "Sub-Category created successfully",
        data: newSubCategory,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Delete SubCategory
  async deleteSubCategory(id: string) {
    try {
      const deleteHoliday = await AssetSubCategory.findByIdAndDelete(id);

      return {
        status: 200,
        message: "SubCategory delete successfully",
        data: deleteHoliday,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Request for Asset
  async assetRequest(req: Request) {
    try {
      const { empId, categoryId, desc, status } = req.body;

      const saveAssetAssign = new AssetAssign({
        empId: empId,
        assetCategoryId: categoryId,
        desc: desc,
        status: status,
      });

      const newAssetAssign = await saveAssetAssign.save();

      return {
        status: 201,
        message: "Request created successfully",
        data: newAssetAssign,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Get Pending Asset Requests
  async getPendingAssetRequests(req: Request) {
    try {
      const { status } = req.query;

      if (status === "Pending") {
        const pendingRequests = await AssetAssign.find({ status: "Pending" });
        if (!pendingRequests || pendingRequests.length === 0) {
          return { status: 404, message: "No pending requests found" };
        }
        return {
          status: 200,
          message: "Pending requests fetched successfully",
          data: pendingRequests,
        };
      }

      const getAssets = await AssetAssign.find();

      return {
          status: 200,
          message: "Pending requests fetched successfully",
          data: getAssets,
        };

    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Asset Request Respone
  async assetStatusUpdate(id: any, req: Request) {
    try {
      const { status, trackingId } = req.body;
      console.log(trackingId);

      const assetRequsetExit = await AssetAssign.findOne({ _id: id });

      if (!assetRequsetExit || assetRequsetExit.status !== "Pending") {
        return { status: 404, message: "Something went wrong" };
      }
      const asseteRequestUpdate = await AssetAssign.findByIdAndUpdate(
        id,
        { $set: req.body },
        { new: true }
      );
      return {
        status: 200,
        message: "Holiday update successfully",
        data: asseteRequestUpdate,
        trackingId: trackingId,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Change subcategory status
  async updateSubCategory(trackingId: number) {
    try {
      const subCategoryExit = await AssetSubCategory.findOne({ trackingId });
      console.log(subCategoryExit);

      const subCategoryUpdate = await AssetSubCategory.findByIdAndUpdate(
        subCategoryExit?._id,
        { status: "In Use" },
        { new: true }
      );
      return {
        status: 200,
        message: "SubCategory status change successfully",
        data: subCategoryUpdate,
      };
    } catch (error) {
      console.log("Error in repo while change subcategory  :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Asset Allocation
  async assetAllocation(req: Request) {
    try {
      const { empId, assetSubCategoryId, desc } = req.body;

      const getCategory = await AssetSubCategory.findById(assetSubCategoryId);

      if (!getCategory) {
        return { status: 404, message: "Asset not found" };
      }

      const saveAssetAssign = new AssetAssign({
        empId: empId,
        assetCategoryId: getCategory.assetCategoryId,
        desc: desc,
        status: "Approved",
      });

      if (!saveAssetAssign) {
        return { status: 500, message: "Something went wrong" };
      }

      const subCategoryUpdate = await AssetSubCategory.findByIdAndUpdate(
        assetSubCategoryId,
        { status: "In Use" },
        { new: true }
      );

      return {
        status: 201,
        message:
          "Assset assign successfully and SubCategory status change successfully",
        data: saveAssetAssign,
      };
    } catch (error) {
      console.log("Error in repo while change subcategory  :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }
}
