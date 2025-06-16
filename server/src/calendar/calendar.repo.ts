import { injectable } from "inversify";
import { Holiday } from "./holiDayCalendar.model";
import { Birthday } from "./birthDayCalendar.model";
import { Request } from "express";

@injectable()
export class CalendarRepo {
  //TODO: Get all Holidays
  async getHoliDays(start: Date, end: Date) {
    try {
      const holidays = await Holiday.find({ date: { $gte: start, $lte: end } });

      //console.log(holidays);

      if (!holidays || holidays.length === 0) {
        return { status: 404, message: "No records" };
      }

      return {
        status: 200,
        message: "Record fetch successfully",
        data: holidays,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Add Holiday
  async addHoliDay(name: string, date: Date, type: string) {
    try {
      const newHoliday = new Holiday({
        name: name,
        date: date,
        type: type,
      });

      const saveHoliday = await newHoliday.save();

      return {
        status: 201,
        message: "Holiday save successfully",
        data: saveHoliday,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Delete HoliDay
  async deleteHoliDay(id: string) {
    try {
      const deleteHoliday = await Holiday.findByIdAndDelete(id);

      return {
        status: 200,
        message: "Holiday delete successfully",
        data: deleteHoliday,
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Update Holiday
  async updateHoliDay(id: any, req: Request) {
    try {
      // const holidayExist = await Holiday.findById({_id: id});
      // console.log(holidayExist+" hiiiiiiiiiiiiiiii");
      
      // if(!holidayExist){
      //   return {status: 404, message: "ID not found"}
      // }

      const updateHoliday = await Holiday.findByIdAndUpdate(
        id,
        {$set: req.body},
        {new: true}
      )
      
      if(!updateHoliday){
        return {status: 404, message: "ID not found"}
      }

      return {status: 200, message: "Holiday update successfully", data: updateHoliday}

    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Get Birthdays
  async getBirthDays(month: any) {
    try {
      const allBirthday = await Birthday.find();

    //  console.log(allBirthday);
      const filtered = allBirthday.filter(
        (b) => b.birthDate && (new Date(b.birthDate).getMonth() + 1 === parseInt(month))
      );

      if (!allBirthday || allBirthday.length === 0 || filtered.length === 0) {
        return { status: 404, message: "No records" };
      }

      return {
        status: 200,
        message: "Record fetch successfully",
        data: filtered
      };
    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: Add Birthday
  async addBirthDay(empId: any, name: string, birthDate: Date) {
    try {
      const newBirthday = new Birthday({
        empId: empId,
        name: name,
        birthDate: birthDate
      })

      const saveBirthday = await newBirthday.save();

      return {status: 201, message: "Birthday date save successfully", data: saveBirthday}

    } catch (error) {
      console.log("Error in repo :" + error);
      return { status: 500, message: "Internal Server Error" };
    }
  }
}
