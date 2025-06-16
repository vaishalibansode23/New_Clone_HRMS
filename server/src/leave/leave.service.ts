import { inject, injectable } from "inversify";
import { TYPES } from "../inversify/type.inversify";
import { LeaveRepo } from "./leave.repo";
import { leaveModel } from "./leave.model";
import { ParsedQs } from "qs";

@injectable()
export class LeaveService{
    
    constructor(@inject(TYPES.LeaveRepo) private leaveRepo:LeaveRepo){}

    getApprovedLeavesByEmployee  = async (query: ParsedQs, userId:string) =>{
        return await this.leaveRepo.getApprovedLeavesByEmployee(query,userId);
    }
   
     getAllApprovedLeave = async (query: ParsedQs) =>{
        return await this.leaveRepo.getAllApprovedLeave(query);
    }

    updateLeaveStatus = async (leaveStatus: string, leaveId: string) =>{
        try {
        const updatedLeave=await this.leaveRepo.updateLeaveStatus(leaveStatus,leaveId);
        //console.log("after updateing status",updatedLeave)
        let currentMonthBalanceLeave=updatedLeave.data?.currentMonthBalanceLeave?? 0;
        let balanceLeave = updatedLeave.data?.balanceLeaves ?? 0;
        console.log(updatedLeave.data?.leaveStatus,",,,,,,");
        
        //console.log(balanceLeave,"bbbb");
        //console.log(currentMonthBalanceLeave,"652636");
        
        
        if(updatedLeave.data?.leaveStatus==='Approved')
                {
                    //currentMonthBalanceLeave=updatedLeave.data.currentMonthBalanceLeave;
                    if(currentMonthBalanceLeave>0)
                    {
                        if(updatedLeave.data.total>=1.5)
                        {
                                currentMonthBalanceLeave=0;
                                balanceLeave=balanceLeave-updatedLeave.data.total;
                               // console.log(balanceLeave,"636366");
                                
                        }
                        else if(updatedLeave.data.total==1)
                        {
                            if(currentMonthBalanceLeave<=updatedLeave.data.total)
                            {
                                currentMonthBalanceLeave=0;
                                balanceLeave=balanceLeave-updatedLeave.data.total;
                            }
                            else{
                                currentMonthBalanceLeave=currentMonthBalanceLeave-updatedLeave.data.total;
                                balanceLeave=balanceLeave-updatedLeave.data.total;
                            }
                        }
                        else if(updatedLeave.data.total==0.5)
                        {
                            if(currentMonthBalanceLeave<=updatedLeave.data.total)
                            {
                                currentMonthBalanceLeave=0;
                                balanceLeave=balanceLeave-updatedLeave.data.total;
                            }
                            else{
                                currentMonthBalanceLeave=currentMonthBalanceLeave-updatedLeave.data.total;
                                balanceLeave=balanceLeave-updatedLeave.data.total;
                            }
                             
                        }
                    
                    }
                    else
                    {
                        balanceLeave=balanceLeave-updatedLeave.data.total;
                    }
                    const updatedData=await leaveModel.findByIdAndUpdate({_id:updatedLeave.data._id}, {
                    currentMonthBalanceLeave:currentMonthBalanceLeave,
                    balanceLeaves:balanceLeave,
                },
                {
                    new: true,           
                    runValidators: true  
                });
                console.log(updatedData);
                
                }    
                return {status:updatedLeave.status,message:updatedLeave.message,leaveStatus:updatedLeave.data?.leaveStatus};
                
                } 
                catch (error)
                {
                     return {status:500,message:'Internal Server Error'};
                }
    }
    //todo:Apply For Leave
    applyForLeave = async (userId:string,empId: string, empName: string, leaveType: string, day: string, fromDate: Date, toDate: Date, reason: string) =>{
        try
        {
            console.log(userId,"in service");
             const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
             const endOfMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);

                // Get approved leaves in current month
                const currentMonthApprovedLeaves = await leaveModel.find({
                empId,
                leaveStatus: 'Approved',
                $or: [
                    { fromDate: { $gte: startOfMonth, $lte: endOfMonth } },
                    { toDate: { $gte: startOfMonth, $lte: endOfMonth } }
                ]
                });

                //Get approved leaves from 1 januwary to current date
                const startOfYear = new Date(new Date().getFullYear(), 0, 1); // 1st January
                const today = new Date(); // current date

                const approvedLeavesFromJanToToday = await leaveModel.find({
                empId,
                leaveStatus: 'Approved',
                $or: [
                    { fromDate: { $gte: startOfYear, $lte: today } },
                    { toDate: { $gte: startOfYear, $lte: today } }
                ]
                });

                let currentMonthBalanceLeave;
                if(currentMonthApprovedLeaves.length>=1.5)
                {
                    currentMonthBalanceLeave=0;
                }
                else if(currentMonthApprovedLeaves.length == 1)
                {
                    currentMonthBalanceLeave=0.5;
                }
                else if(currentMonthApprovedLeaves.length == 0.5)
                {
                    currentMonthBalanceLeave=1;
                }
                else
                {
                    currentMonthBalanceLeave=1.5;
                }
                const balanceLeaves=18-approvedLeavesFromJanToToday.length
                const totalDays = Math.ceil((new Date(toDate).getTime() - new Date(fromDate).getTime()) / (1000 * 60 * 60 * 24)) + 1;

        return await this.leaveRepo.applyForLeave(userId,empId,empName,leaveType,day,fromDate,toDate,reason,currentMonthBalanceLeave , balanceLeaves , totalDays);
        }catch (error) {
                return {status:500,message:'Internal Server Error'};
        }
    }

}