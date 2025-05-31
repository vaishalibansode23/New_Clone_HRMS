import { Request } from 'express';
import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { UserRepo } from "./user.repo";
import { sendMail } from '../utils/mailer.config';

@injectable()
export class UserService{

    constructor(@inject(TYPES.UserRepo) private userRepo: UserRepo){}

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