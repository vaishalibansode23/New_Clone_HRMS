import { controller, httpPost } from "inversify-express-utils";
import { AdminService } from "./admin.service";
import { inject } from "inversify";
import { Request, Response } from "express";
import { TYPES } from "../inversify/type.inversify";

@controller("/api/admin")
export class AdminController {
  constructor(@inject(TYPES.AdminService) private adminService: AdminService) {}

  /**
   * @swagger
   * tags:
   *   name: Admin
   *   description: Admin management
   */

  /**
   * @swagger
   * /api/admin/signup:
   *   post:
   *     summary: Register a new admin
   *     tags: [Admin]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - name
   *               - email
   *               - password
   *             properties:
   *               name:
   *                 type: string
   *                 example: John Doe
   *               email:
   *                 type: string
   *                 example: john.doe@example.com
   *               password:
   *                 type: string
   *                 example: securePassword123
   *     responses:
   *       201:
   *         description: Successfully Submit
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                 data:
   *                   type: object
   *       409:
   *         description: User already exists
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *       500:
   *         description: Internal Server Error
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   */
  @httpPost("/signup")
  async signup(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;
      const result = await this.adminService.signUp(name, email, password);

      res
        .status(result.status)
        .json({ message: result.message, data: result.data });
    } catch (error) {
      res.status(500).json({ error: error });
    }
  }

  /**
   * @swagger
   * /api/admin/login:
   *   post:
   *     summary: Admin login
   *     tags: [Admin]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - email
   *               - password
   *             properties:
   *               email:
   *                 type: string
   *                 example: john.doe@example.com
   *               password:
   *                 type: string
   *                 example: securePassword123
   *     responses:
   *       200:
   *         description: Login Successful
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                 token:
   *                   type: string
   *       401:
   *         description: Incorrect password
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *       404:
   *         description: User Not Found
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *       500:
   *         description: Internal Server Error
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   */
  @httpPost("/login")
  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      console.log(email, password);
      const user = await this.adminService.login(email, password);
      const jwtToken = `${user.token}`;
      res.cookie("token", jwtToken, {
        httpOnly: true,
        secure: false,
        maxAge: 24 * 60 * 60 * 1000,
      });
      //  console.log(jwtToken);
      return res
        .status(user.status)
        .json({ message: user.message, token: user.token });
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  //TODO: Controller for HR creation
  @httpPost("/hrcreation")
  async hrCreate(req: Request, res: Response){
    try {
      const {email} = req.body;
      const result = await this.adminService.createHr(email);
     // console.log(result);
      
      return res
        .status(result.status)
        .json({ message: result.message});
    } catch (error) {
      res.status(500).json({ message: "Internal Server Error" });
    }
  }

  
}
