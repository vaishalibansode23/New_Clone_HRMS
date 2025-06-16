import { controller, httpDelete, httpGet, httpPatch, httpPost, request, response } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { CalendarService } from "./calendar.service";
import { inject } from "inversify";
import { Request, Response } from "express";

@controller("/api/calendar")
export class CalendarController {
  constructor(
    @inject(TYPES.CalendarService) private calendarService: CalendarService
  ) {}

  //TODO: Get all Holidays
  @httpGet("/getholiday")
  async getHoliDays(req: Request, res: Response) {
    try {
      const { month, year } = req.query;

      const result = await this.calendarService.getHoliDays(month, year);

      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
        console.log("Error in controller :" + error);
        res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Add Holiday
  @httpPost("/addholiday")
  async addHoliDay(req: Request, res: Response) {
    try {
        const { name, date, type } = req.body;
        const result = await this.calendarService.addHoliDay(name, date, type)

        res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
        console.log("Error in controller :" + error);
        res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Delet Holiday
  @httpDelete("/deleteholiday/:id")
  async deleteHoliDay(req: Request, res: Response){
    try {
        const id = req.params.id;
        const result = await this.calendarService.deleteHoliDay(id);

        res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
        console.log("Error in controller :" + error);
        res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Update Holiday
  @httpPatch("/updateholiday/:id")
  async updateHoliDay(@request() req: Request, @response() res: Response) {
    try {
      const id = req.params.id;
      const result = await this.calendarService.updateHoliDay(id, req);

      res.status(result.status).json({message: result.message, data: result.data})
    } catch (error) {
        console.log("Error in controller :" + error);
        res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Get Birtdays
  @httpGet("/getbirthday")
  async getBirthDays(req: Request, res: Response){
    try {
      const {month} = req.query;
      const result = await this.calendarService.getBirthDays(month);
      res.status(result.status).json({message: result.message, data: result.data})
    } catch (error) {
        console.log("Error in controller :" + error);
        res.status(500).json({ message: "Internal Server Error" });
    }
  }

}
