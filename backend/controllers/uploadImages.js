import fs from 'fs'
import path from 'path'

import Resume from'../models/resumeModel.js'
import upload from '../middleware/uploadMiddleware.js'

export const uploadResumeImages=async(req,res) => {
    try{
        //CONFIGURE MULTER TO HANDLE IMAGESS
        upload.fields([{name: "thumbnail"},{name: "profileImage"}])
        (req,res,async(err) => {
            if(err){
                return res.status(400).json({message:"file upload failed",error:error.message})
            }
            const resumeId=req.params.id;
            const resume=await Resume.findOne({_id: resumeId, userId: req.user._id})
                if(!resume){
                    return res.status(404).json({message: "Resume not found unauthorized"})
                }
                //USE PROCESS CWD TO LOCATE UPLOAD FOLDER
                const uploadFoler=path.join(process.cwd(),"upload")
                const baseUrl=`${req.protocol}://${req.get("host")}`;

                const newThumbnail =req.files.newThumbnail?.[0];
                const newProfileImage=req.files.ProfileImage?.[0];

                if(newThumbnail){
                    if(resume.thumbnailLink){
                        const oldThumbnail=path.join(uploadsFolder,path.basename(resume,thumbnailLink));
                        if(fs.existsSync(oldThumbnail))
                            fs.unlinkSync(oldThumbnail)
                    }
                    resume.thumbnailLink= `${baseUrl}/uploads/${newThumbnail.filename}`;
                    }

                    //SAME FOR PROFILEPREVIEW IMAGE 
                    if(newProfileImage){
                        if(resume.profileInfo?.profilePreviewUrl){
                            const oldProfile=path.join(uploadFoler,path.basename(resume.profileInfo.profilePreviewUrl));
                            if(fs.existsSync(oldProfile))
                                fs.unlinkSync(oldProfile)
                        }
                        resume.profileInfo.profilePreviewUrl=`${baseUrl}/uploads/${newProfileImage.filename}`;
                    }
                    await resume.save();
                    res.status(200).json ({
                        message: "image uploaded successfully",
                        thumbnailLink : resume.thumbnailLink,
                        profilePreviewUrl : resume.profileInfo.profilePreviewUrl
                    })
                 })
    }
    catch (error){
        console.log('error uploading image:',err);
        res.status(500).json ({
            message:"failed to uploads images",
            error: err.message
        })

    }

}