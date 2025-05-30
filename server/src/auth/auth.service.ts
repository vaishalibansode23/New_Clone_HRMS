import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { AuthRepo } from "./auth.repo";

@injectable()
export class AuthService{
constructor(@inject(TYPES.AuthRepo) private authRepo:AuthRepo){}
 login = async (email: string, password: string) => {
    return await this.authRepo.login(email, password);
  };
}