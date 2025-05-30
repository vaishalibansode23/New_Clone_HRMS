import { Counter } from "../counter/counter.model";

export const getNextEmployeeId = async (): Promise<string> => {
  const counter = await Counter.findOneAndUpdate(
    { id: "employeeId" },
    { $inc: { seq: 1 } },
    { new: true, upsert: true } // Creates if not exists
  );
  const formattedId = `EMP${String(counter.seq).padStart(4, "0")}`;
  return formattedId;
};