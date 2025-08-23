import { injectable } from "inversify";
import { Notification } from "./notification.model";

@injectable()
export class NotificationService{
    doMarkAsRead = async (userId: any) =>{
        try {
                const nottification=await Notification.updateMany({ recipient: userId, isRead: false }, { isRead: true },{new:true});
                if(!nottification)
                {
                    return {status:404,message:'notifications not found'}
                }
                return {status:200,message:'success', data:nottification}
        } catch (error) {
             return {status:500,message:'Internal Server Error'}
        }
    }
    deleteAllNotification = async (userId:string) =>{
        try {
             const notifications=await Notification.deleteMany({ recipient: userId });
             if(!notifications)
             {
                return {status:404,message:'notifications not found'}
             }
             return {status:200,message:'notifications deleted Successfully' , data:notifications}
        } catch (error) {
            return {status:500,message:'Internal Server Error'}
        }
    }
    deleteNotificationById = async (userId: string, notificationId: string) =>{
        try {
            const notification = await Notification.findOneAndDelete({
           _id: notificationId,
           recipient: userId,
           });

      if (!notification) {
      return { message: 'Notification not found or unauthorized' , status:404};
      }
       return { message: 'Notification deleted' , status:200 , data :notification};
        } catch (error) {
            return {status:500 , message:'Internal Server Error'}
        }
    }
    allNotification = async(userId: string) =>{
        try {
            const allNotifications = await Notification.find({ recipient: userId })
                .sort({ createdAt: -1 })
                .select('message -_id');
                if(allNotifications)
                {
                    return {statusCode:200,message:'Success',data:allNotifications}
                }
                return {statusCode:404,message:'Notifications not found for this use'}
        } catch (error) {
            return {statusCode:500,message:'Internal Server Error'}
        }
    }

    recentNotification = async (userId: string) =>{
        try {
            const recentNotifications = await Notification.find({ recipient: userId })
                .sort({ createdAt: -1 })
                .limit(3)
                .select('message -_id');
                if(recentNotifications)
                {
                    return {statusCode:200,message:'Success',data:recentNotifications}
                }
                return {statusCode:404,message:'Recent Notifications not found for this use'}
        } catch (error) {
            return {statusCode:500,message:'Internal Server Error'}
        }
    }

}