import { inject, injectable } from "inversify";
import { AdminRepo } from "./admin.repo";
import { TYPES } from "../inversify/type.inversify";
import { sendMail } from '../utils/mailer.config';

@injectable()
export class AdminService {
  constructor(@inject(TYPES.AdminRepo) private adminRepo: AdminRepo) {}

  //TODO: Service for Admin signup
  async signUp(name: string, email: string, password: string) {
    const result = await this.adminRepo.signUp(name, email, password);
    return result;
  }

  //TODO: Service for Admin login
  async login(email: string, password: string) {
    return await this.adminRepo.login(email, password);
  }

  //TODO: Service for HR creation
  async createHr(email:string){
    const generatedPassword = Math.random().toString(36).slice(-8);
    const result = await this.adminRepo.createHr(email, generatedPassword);
    if(result.status === 201) {
      //* Send mail to HR
      const subject = 'Complete Your HR Profile';
      const html = `<p>Welcome! Please complete your HR profile. Login with your email and Your temporary password is: <b>${generatedPassword}</b></p>`;
      await sendMail(email, subject, html);
    }
    return { email, password: generatedPassword, ...result };
  }

}
