import { Request } from 'express';
import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { UserRepo } from "./user.repo";
import { sendMail } from '../utils/mailer.config';
import { CalendarRepo } from '../calendar/calendar.repo';
import { ParsedQs } from 'qs';

// @injectable()
// export class UserService{

//     constructor(@inject(TYPES.UserRepo) private userRepo: UserRepo,
//                 @inject(TYPES.CalendarRepo) private calendarRepo: CalendarRepo){}


@injectable()
export class UserService{
 
    constructor(@inject(TYPES.UserRepo) private userRepo: UserRepo,
    @inject(TYPES.CalendarRepo) private calendarRepo: CalendarRepo
  )
    {}
    
    getAllEmployees = async (query:ParsedQs) =>{
    return await this.userRepo.getAllEmployees(query);
  }
  
    createNewAdmin = async (firstName: string, email: string, role: string) =>{
      const generatedPassword = Math.random().toString(36).slice(-8);
    const newAdmin=await this.userRepo.createNewAdmin(firstName,email,generatedPassword,role);
    if(newAdmin.status === 201) {
              //* Send mail to New Admin EmailID
              const subject = 'Your Admin login Password';
              const html = `<p>Welcome ${firstName} Login as 'Admin' with your 
              emailId <b>${email}</b> and Your temporary admin login password is: <b>${generatedPassword}</b></p>`;
              await sendMail(email, subject, html);
            }
         return newAdmin;
  }
   changePassword = async (
    userId: string,
    oldPassword: string,
    newPassword: string
  ) => {
    return await this.userRepo.changePassword(userId, oldPassword, newPassword);
  };
  
    updateShift = async (shiftRequestId: string, shiftStatus: string, shiftTime: any, shiftName: any) =>{
  
      return await this.userRepo.updateShift(shiftRequestId,shiftStatus,shiftTime,shiftName);

  }

    //TODO: Service for create User
    async createUser(data: any, req: Request){
         const generatedPassword = Math.random().toString(36).slice(-8);
            const result = await this.userRepo.createUser(data, req, generatedPassword)
            const { email, firstName, lastName, dob } = data; 
            if(result.status === 201) {
              //* Send mail to HR
              const subject = 'Complete Your Profile';
              const html = `<p>Welcome ${firstName}! Please complete your profile. Login with your 
              email and Your temporary password is: <b>${generatedPassword}</b></p>`;
              await sendMail(email, subject, html);

              //*Add BirthDay To Calendar
              const addBirthDay = await this.calendarRepo.addBirthDay(result.id, `${firstName} ${lastName}`, dob);
            }
            return result;
    }

     //  TODO: Get all RM
      async getAllReportingManager() {
        const result = await this.userRepo.getAllReportingManager();
        return result;
      }
    
    //TODO: Get all employee
    async getAllEmp(){
      const result = await this.userRepo.getAllEmp();
      return result;
    }

    //TODO: Get by id
    async getEmpById(empId: string){
      const result = await this.userRepo.getEmpById(empId);
      return result;
    }

    //TODO: Emp delete by id
    async empDeleteById(empId: string){
      const result = await this.userRepo.empDeleteById(empId);
      return result;
    }

    //TODO: Update employee
     async updateEmployee(empId: string, req: Request){
      const result = await this.userRepo.updateEmployee(empId, req);
      return result;
    }

    //TODO: Service for HR creation
    async createHr(email:string){
        const generatedPassword = Math.random().toString(36).slice(-8);
        const result = await this.userRepo.createHr(email, generatedPassword);
        if(result.status === 201) {
          //* Send mail to HR
          const subject = 'Complete Your HR Profile';
          const html = `<p>Welcome! Please complete your HR profile. Login with your email and Your temporary password is: <b>${generatedPassword}</b></p>`;
          await sendMail(email, subject, html);
        }
        return { email, password: generatedPassword, ...result };
      }
}