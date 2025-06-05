import { inject } from "inversify";
import { controller, httpGet, httpPost } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { AttendanceService } from "./attendance.service";
import { Request, Response } from "express";

@controller("/api/attendance")
export class AttendanceController {

    constructor(@inject(TYPES.AttendanceService) private attendanceService: AttendanceService) { }

    //TODO: Get attendance
    @httpGet("/getall")
  async getAttendance(req: Request, res: Response) {
        try {
            const { id, month, year, type, week } = req.query;

            const result = await this.attendanceService.getAttendance(
                id ? String(id) : undefined,
            month ? String(month) : undefined,
            year ? String(year) : undefined,
            type === "weekly" || type === "monthly" ? type : undefined,
            week ? Number(week) : undefined
            );

            res.status(200).json({
                message: result.message,
                records: result.records,
            });
        } catch (error) {
            console.log(error);
            res.status(500).json({ error: error });
        }
    }


    //TODO: CheckIn for employee
    @httpPost("/checkin")
    async checkIn(req: Request, res: Response) {
        try {
            const { id } = req.body;
            const result = await this.attendanceService.checkIn(id);
            return res.status(result.status).json({ message: result.message });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }

    //TODO: CheckOut for employee
    @httpPost("/checkout")
    async checkOut(req: Request, res: Response){
        try {
            const { id } = req.body;
            const result = await this.attendanceService.checkOut(id);
            return res.status(result.status).json({ message: result.message });     
        } catch (error) {
            res.status(500).json({ message: "Internal Server Error" });
        }
    }


}