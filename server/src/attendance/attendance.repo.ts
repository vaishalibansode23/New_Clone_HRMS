import { injectable } from "inversify";
import { attendanceModel } from "./attendance.model";
import moment from "moment";

@injectable()
export class AttendanceRepo {
  //TODO: Get attendance
  async getAttendance(
    id: any,
    month: any,
    year: any,
    type: "weekly" | "monthly" = "monthly",
    week?: number
  ): Promise<any> {
    try {
      const attendance = await attendanceModel
        .find()
        .populate({
          path: "empId",
          select: "empId firstName lastName ",
          model: "User",
        })
        .exec();

      const today = moment().startOf("day");
      const filterMonth = month || today.format("MM");
      const filterYear = year || today.format("YYYY");
      const filterId = id || null;
      console.log(`id is ${filterId}, ${filterMonth}`);

      let filtered = attendance;

      if (!id) {
        filtered = attendance;
        console.log("in not provided id section");
      } else if (id && month) {
        console.log("in id and month provided section");
        filtered = attendance.filter((entry) => {
          const entryDate = moment(entry.date).startOf("day");

          return (
            (typeof entry.empId === "object" &&
            entry.empId !== null &&
            "id" in entry.empId
              ? (entry.empId as any).id === filterId
              : entry.empId?.toString() === filterId) &&
            entryDate.format("MM") === filterMonth
          );
        });
        //  console.log(filtered);
      } else if (id && week) {
        console.log(`in id and week provided section ${week}`);

        const filterWeek = Number(week);
        //console.log(year);

        const filterWeekYear = year || today.format("YYYY");
        //console.log(filterWeekYear);

        filtered = attendance.filter((entry) => {
          const entryDate = moment(entry.date).startOf("day");
          //console.log(entryDate.isoWeek());

          return (
            (typeof entry.empId === "object" &&
            entry.empId !== null &&
            "id" in entry.empId
              ? (entry.empId as any).id === filterId
              : entry.empId?.toString() === filterId) &&
            entryDate.isoWeek() === filterWeek &&
            entryDate.format("YYYY") === String(filterWeekYear)
          );
        });
      } else if (id) {
        console.log(`in ${id} provided section`);

        filtered = attendance.filter((entry) => {
          const entryDate = moment(entry.date).format("YYYY-MM-DD");
          console.log(entryDate);
          return (
            (typeof entry.empId === "object" &&
            entry.empId !== null &&
            "id" in entry.empId
              ? (entry.empId as any).id === filterId
              : entry.empId?.toString() === filterId) &&
            entryDate === today.format("YYYY-MM-DD")
          );
        });
        console.log(`filterd data is ${filtered}`);
      }

      const formattedRecords = filtered.map((record) => ({
        ...record.toObject(),
        date: moment(record.date).format("DD-MM-YY"),
      }));
      console.log(`formated data id ${formattedRecords}`);

      return {
        message: "Attendance report fetched successfully!",
        records: formattedRecords,
      };
    } catch (error) {
      console.log(error);
    }
  }

  //TODO: CheckIn for employee
  async checkIn(id: string) {
    try {
      const today = new Date().toISOString().split("T")[0];

      //  console.log(today);
      const existing = await attendanceModel.findOne({
        empId: id,
        date: today,
      });
      //   console.log(existing);
      if (existing?.checkIn) {
        return { status: 400, message: "Already checked in" };
      }

      const now = new Date();
      const punctuality = now.getHours() > 9 ? "Late" : "On Time";

      const record =
        existing || new attendanceModel({ empId: id, date: today });
      record.checkIn = now;
      record.punctuality = punctuality;

      await record.save();
      return { status: 201, message: "Checked in" /* checkIn: now */ };
    } catch (error) {
      console.log(error);
      return { status: 500, message: "Internal Server Error" };
    }
  }

  //TODO: CheckOut for employee
  async checkOut(id: string) {
    try {
      const today = new Date().toISOString().split("T")[0];

      const record = await attendanceModel.findOne({ empId: id, date: today });
      if (!record?.checkIn) {
        return { status: 400, message: "Check-in required first" };
      }
      if (record.checkOut) {
        return { status: 400, message: "Already checked out" };
      }
      const now = new Date();
      record.checkOut = now;

      const workedHours =
        (now.getTime() - new Date(record.checkIn).getTime()) / (1000 * 60 * 60);

      record.status =
        workedHours >= 8
          ? "Full Day"
          : workedHours >= 4
          ? "Half Day"
          : "Absent";

      await record.save();
      return {
        status: 201,
        message: "Checked out",
        checkOut: now,
        workedHours,
      };
    } catch (error) {
      return { status: 500, message: "Internal Server Error" };
    }
  }
}
