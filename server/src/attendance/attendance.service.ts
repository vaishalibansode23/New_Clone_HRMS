import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { AttendanceRepo } from "./attendance.repo";

@injectable()
export class AttendanceService{

    constructor(@inject(TYPES.AttendanceRepo) private attendanceRepo: AttendanceRepo){}

    //TODO: Get attendance
    //TODO: Get attendance
    async getAttendance(
        id: any,
        month: any,
        year: any,
        type: "weekly" | "monthly" = "monthly",
        week?: number
    ){
        const result = await this.attendanceRepo.getAttendance(id, month, year, type, week);
        return result;
    }


    //TODO: Checkin employee
    async checkIn(id: string){
        const result = await this.attendanceRepo.checkIn(id);
        return result;
    }

    //TODO: Checkout employee
    async checkOut(id: string){
        const result = await this.attendanceRepo.checkOut(id);
        return result;    
    }

}