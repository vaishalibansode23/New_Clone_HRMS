import { Request } from 'express';
import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { UserRepo } from "./user.repo";
import { sendMail } from '../utils/mailer.config';
import { ParsedQs } from 'qs';

@injectable()
export class UserService{
 
    constructor(@inject(TYPES.UserRepo) private userRepo: UserRepo){}
    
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
            const { email, firstName } = data; 
            if(result.status === 201) {
              //* Send mail to HR
              const subject = 'Complete Your Profile';
              const html = `<p>Welcome ${firstName}! Please complete your profile. Login with your 
              email and Your temporary password is: <b>${generatedPassword}</b></p>`;
              await sendMail(email, subject, html);
            }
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