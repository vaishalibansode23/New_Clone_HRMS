import { inject } from "inversify";
import { controller, httpDelete, httpGet, httpPatch } from "inversify-express-utils";
import { TYPES } from "../inversify/type.inversify";
import { NotificationService } from "./nottification.service";
import { authMiddleware, AuthRequest } from "../middleware/auth.middleware";
import { roleWiseAuthrization } from "../middleware/roleWiseAuthrization.middleware";
import { Response } from "express";
@controller('/api/notification')
export class NottificationController{
    constructor(@inject(TYPES.NotificationService) private notificationService:NotificationService){}

    //todo:Get Recent Nottification
    @httpGet('/getrecent',authMiddleware,roleWiseAuthrization('Admin' , 'Admin-Hr' , 'Reporting-Manager' , 'TL' , 'Jr-Hr'))
    async recentNotification(req:AuthRequest,res:Response){
        const userId = req.user._id;
        try {
            const notifications=await this.notificationService.recentNotification(userId);
            console.log(notifications.data);
            res.status(notifications.statusCode).json({message:notifications.message,data:notifications.data})
        } catch (error) {
            res.status(500).json({message:'Internal Server Error'});
        }
    }

    //todo:Get All Notification
     @httpGet('/getall',authMiddleware,roleWiseAuthrization('Admin' , 'Admin-Hr' , 'Reporting-Manager' , 'TL' , 'Jr-Hr'))
    async allNotification(req:AuthRequest,res:Response){
        const userId = req.user._id;
        try {
            const notifications=await this.notificationService.allNotification(userId);
            console.log(notifications.data);
            res.status(notifications.statusCode).json({message:notifications.message,data:notifications.data})
        } catch (error) {
            res.status(500).json({message:'Internal Server Error'});
        }
    }

    //todo:Remove Notification By Id
    @httpDelete('/delete/:id',authMiddleware,roleWiseAuthrization('Admin' , 'Admin-Hr' , 'Reporting-Manager' , 'TL' , 'Jr-Hr'))
    async deleteNotificationById(req:AuthRequest,res:Response)
    {
        try {
                 const userId = req.user._id;
                 const notificationId = req.params.id;
                 const deletedNotification=await this.notificationService.deleteNotificationById(userId,notificationId);
                 console.log(deletedNotification.message);
                 console.log(deletedNotification.data);
                 res.status(deletedNotification.status).json({message:deletedNotification.message,data:deletedNotification.data})
        } catch (error) {
            res.status(500).json({message:'Internal Server Error'});
        }
    }

    //todo:Remove All Notifications
    @httpDelete('/deleteall' ,authMiddleware,roleWiseAuthrization('Admin' , 'Admin-Hr' , 'Reporting-Manager' , 'TL' , 'Jr-Hr'))
    async deleteAllNotification(req:AuthRequest,res:Response)
    {
        try {
            
            const userId = req.user._id;
            const notifications=await this.notificationService.deleteAllNotification(userId);
            console.log(notifications.message,"notification")
            res.status(notifications.status).json({message:notifications.message,data:notifications.data});
        } catch (error) {
            res.status(500).json({message:'Internal Server Error'});
        }
    }

    //todo:Marke As Read 
    @httpPatch('/mark-as-read',authMiddleware,roleWiseAuthrization('Admin' , 'Admin-Hr' , 'Reporting-Manager' , 'TL' , 'Jr-Hr'))
    async doMarkAsRead(req:AuthRequest,res:Response)
    {
        try {
                 const userId = req.user._id;
                 const notifications=await this.notificationService.doMarkAsRead(userId);

        } catch (error) {
            res.status(500).json({message:'Internal Server Error'});
        }
    }
}