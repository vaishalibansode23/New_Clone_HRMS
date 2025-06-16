import { Model, PopulateOptions } from "mongoose";

interface QueryOptions {
  searchFields?: string[];
  filters?: Record<string, any>;
  sort?: string;
  allowedSortFields?: string[];
  defaultSort?: string;
  page?: number;
  limit?: number;
  lookups?: {
    from: string;
    localField: string;
    foreignField: string;
    as: string;
    unwind?: boolean;
    projectFields?: string[];
  }[];
}

export const queryBuilder = async (
  model: Model<any>,
  query: Record<string, any>,
  options: QueryOptions
) => {
 
  const {
    searchFields = [],
    filters = {},
    sort = "",
    allowedSortFields = [],
    defaultSort = "createdAt",
    lookups = [],
  } = options;
  const page = Number(query.page) > 0 ? Number(query.page) : 1;
  const limit = Number(query.limit) > 0 ? Number(query.limit) : 15;
  const skip = (page - 1) * limit;
  const pipeline: any[] = [];

  
  if (query.search && searchFields.length > 0) {
    const searchRegex = new RegExp(query.search, "i");
    pipeline.push({
      $match: {
        $or: searchFields.map((field) => ({
          [field]: { $regex: searchRegex },
        })),
      },
    });
  }

  
  if (Object.keys(filters).length > 0) {
    pipeline.push({
      $match: filters,
    });
  }

  for (const lookup of lookups) {
    pipeline.push({
      $lookup: {
        from: lookup.from,
        localField: lookup.localField,
        foreignField: lookup.foreignField,
        as: lookup.as,
      },
    });

    if (lookup.unwind) {
     // pipeline.push({ $unwind: `$${lookup.as}` });
      pipeline.push({ $unwind: `$${lookup.as}` });
    }

    if (lookup.projectFields && lookup.projectFields.length > 0) {
      const addFields: Record<string, any> = {};
      for (const field of lookup.projectFields) {
       // addFields[field] = `$${lookup.as}.${field}`;
        addFields[field] = `$${lookup.as}.${field}`;
      }
      pipeline.push({ $addFields: addFields });
    }
  }

  
  const sortObj: Record<string, 1 | -1> = {};
  const sortFields = typeof sort === "string" && sort ? sort.split(",") : [];

  for (const field of sortFields) {
    const isDescending = field.startsWith("-");
    const actualField = isDescending ? field.slice(1) : field;

    if (
      allowedSortFields.length === 0 ||
      allowedSortFields.includes(actualField)
    ) {
      sortObj[actualField] = isDescending ? -1 : 1;
    }
  }

  if (Object.keys(sortObj).length === 0 && defaultSort) {
    const isDescending = defaultSort.startsWith("-");
    const actualField = isDescending ? defaultSort.slice(1) : defaultSort;
    sortObj[actualField] = isDescending ? -1 : 1;
  }

  pipeline.push({ $sort: sortObj });

  // 📄 Count total
  const countPipeline = [...pipeline, { $count: "total" }];
  const countResult = await model.aggregate(countPipeline);
  const total = countResult[0]?.total || 0;

  // 📑 Pagination
  pipeline.push({ $skip: skip });
  pipeline.push({ $limit: limit });
 //console.log("in pagination utils")

  // 🧪 Execute final query
  const data = await model.aggregate(pipeline);
  //console.log(data,"in pagination");
  
  return {
    data,
    meta: {
      total,
      page,
      pages: Math.ceil(total / limit),
    },
  };
};



