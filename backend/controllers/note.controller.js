import {Note} from "../models/Note.js"
import {asyncHandler} from "../utils/asyncHandler.js"
import {ApiError} from "../utils/ApiError.js"

// gets NOTES
export const getNotes= asyncHandler(async(req,res)=>{
const { lead, contact,search}=req.query;
const filter={owner:req.user._id};
if(!lead)filter.lead=lead;
if(!contact)filter.contact=contact;
if(!search) filter.content=RegExp(search,"i")
 
    const notes=await Note.find(filter)
    .sort({pinned:-1,createdAt:-1})
    .populate("lead","name company")
    .populate("contact","company name")

    res.json({ success:true, count:notes.length,notes})
});

// create note
export const createNote= asyncHandler(async(req,res)=>{
    const {content,lead,contact,pinned}=req.body
    if(!content) throw new ApiError (404," Note content is req")

        const note =await Note.create({
owner:req.user._id,
content,
lead:lead||null,
pinned:Boolean(pinned),
        });
        res.status(201).json({success:true,note})
})
// update note
export const updateNote= asyncHandler(async(req,res)=>{
const {owner, ...updates}=req.body
const note = await Note.findByIdAndUpdate(
    { _id:req.params.id, owner:req.user._id},
    updates,
    {new:true, runValidators:true}
)
if(!note) throw new ApiError(404,"Note not found")
    res.json({success:true,note})
})
// delete note
export const deleteNote= asyncHandler(async(req,res)=>{
    const note=await  Note.findByIdAndDelete({ _id:req.params.id, owner:req.user._id})
    if(!note) throw new ApiError(404,"Note not found")
res.json({success:true,message:"Note deleted"})
    })