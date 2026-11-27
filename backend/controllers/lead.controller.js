import {Lead} from "../models/Lead.js"
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";

// get leads
export const getLeads = asyncHandler(async (req, res) => {
 const { status, priority,source,search } = req.query;

 const filter={owner:req.user._id};
 if(status) filter.status=status;
 if(priority) filter.priority=priority;
 if(source) filter.source=source;
  if(search){
    const rx=new RegExp(search,"i");
    filter.$or=[{name:rx},{email:rx},{phone:rx},{company:rx}]
  }
  const leads = await Lead.find(filter).sort({order:1,createdAt:-1});
  res.status(200).json(leads);
})

// get lead
export const getLead = asyncHandler(async (req, res) => {
    const lead = await Lead.findOne({
        _id: req.params.id,
        owner: req.user._id
    });

    if (!lead) {
        throw new ApiError(404, "Lead not found");
    }

    res.status(200).json({
        success: true,
        lead
    });
});
// create lead
export const createLead = asyncHandler(async (req, res) => {
 const lead = await Lead.create({...req.body,owner:req.user._id});
 res.status(201).json(lead) ({ success: true, lead });
})
// update lead
export const updateLead = asyncHandler(async (req, res) => {
 const {owner, ...updates}=req.body;
const  lead = await Lead.findOneAndUpdate({_id:req.params.id,owner:req.user._id},updates,{new:true});
if(!lead) throw new ApiError(404,"Lead not found");
res.status({ success: true, lead });
})
// delete lead
export const deleteLead = asyncHandler(async (req, res) => {
 const lead = await Lead.findOneAndDelete({_id:req.params.id,owner:req.user._id});
 if(!lead) throw new ApiError(404,"Lead not found");
 res.status({ success: true, message: "Lead deleted" });
})
// reorder leads
export const reorderLeads = asyncHandler(async (req, res) => {
 const {updates}=req.body;
 if(!Array.isArray(updates)){
    throw new ApiError(400,"Updates must be an array");
 }
 await Promise.all(
    updates.map((u)=>
    Lead.updateOne({_id:u.id,owner:req.user._id},
        {$set:{ status:u.status,order:u.order}})
    )
 );
 res.status({ success: true, message: "Pipelines Updated" });
})