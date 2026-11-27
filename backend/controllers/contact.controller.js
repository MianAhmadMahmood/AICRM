import {Contact} from "../models/Contact.js"
import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiError } from "../utils/ApiError.js"

// getContacts
export const getContacts = asyncHandler(async (req, res) => {
    const {search,tag}=req.query;
    const filter={owner:req.user._id};

    if(tag) filter.tags=tag
    if(search){
        const rs = new RegExp(search,"i");
        filter.$or=[{name:rs},{email:rs},{company:rs}]
    }
    const contacts = await Contact.find(filter).sort({favorite:-1,name:1});
    res.json({success:true, count:contacts.length,contacts});
})

// getContact
export const getContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findOne({ _id: req.params.id, owner: req.user._id });
    if(!contact) throw new ApiError(404," Contact not found")
        res.json({ success:true,contact});
    });
    // createContact
export const createContact = asyncHandler(async (req, res) => {
     const contact = await Contact.create({ ...req.body, owner: req.user._id });
     res.status(201).json({success:true,contact});
});

// update contact
export const updateContact= asyncHandler (async(req,res)=>{
    const{owner,...updates}=rew.body;
    const contact= await Contact.findOneAndUpdate( 
    {_id:req.params.id,owner:req.user._id},
    updates,
    {new:true,runValidators:true}
);
if(!contact) throw new ApiError(404," Contact not found");
res.json({success:true, contact})
}) 
// delete Contact
export const deleteContact= asyncHandler(async(req,res)=>{
  const contact = await contact.findOneAndDelete({
    _id:req.params.id,
    owner:req.user._id,
  });
  if(!contact) throw new ApiError(404,"Contact not found")
    res.json({ success:true , message:"Contact Deleted"})
})