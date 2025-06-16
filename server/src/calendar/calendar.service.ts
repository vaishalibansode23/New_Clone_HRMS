import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { CalendarRepo } from "./calendar.repo";
import { Request } from "express";

@injectable()
export class CalendarService {
  constructor(@inject(TYPES.CalendarRepo) private calendarRepo: CalendarRepo) {}

  //TODO: Get all Holidays
  async getHoliDays(month: any, year: any) {
    const start = new Date(year, month - 1, 1);
    const end = new Date(year, month, 0);

    const result = await this.calendarRepo.getHoliDays(start, end);

    return result;
  }

  //TODO: Add Holiday
  async addHoliDay(name: string, date: Date, type: string){
    
    const result = await this.calendarRepo.addHoliDay(name, date, type);

    return result;
  }

  //TODO: Delete Holiday
  async deleteHoliDay(id: string) {
    const result = await this.calendarRepo.deleteHoliDay(id);

    return result;
  }

  //TODO: Update Holiday
  async updateHoliDay(id: any, req: Request) {
    const result = await this.calendarRepo.updateHoliDay(id, req);

    return result;
  }
  
  //TODO: Get Birthdays
  async getBirthDays(month: any) {
    const result = await this.calendarRepo.getBirthDays(month);
    return result;
  }
  
}
