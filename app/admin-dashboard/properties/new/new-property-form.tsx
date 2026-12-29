"use client"
import * as React from "react";
import * as z from 'zod';
import { propertySchema } from "@/validation/propertySchema";

import PropertyForm from "@/components/property-form";
import { PlusCircleIcon } from "lucide-react";
import { useAuth } from "@/context/auth";
import { saveNewProperty } from "./actions";
import { savePropertyImages } from "../actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ref, uploadBytesResumable, UploadTask } from "firebase/storage";
import { storage } from "@/firebase/client";


export default function NewPropertyForm(){
    const auth = useAuth();
    const router = useRouter();

    const handleSubmit = async (data: z.infer<typeof propertySchema>) => {
        const token = await auth?.user?.getIdToken();
        
        if(!token){
            return;
        }

        const {images, ...rest} = data;
        const response = await saveNewProperty(rest, token);
        const propertyId = response.propertyId;



        if(!!response.error || !propertyId){
            toast.error("Error!",{
                description: `Property: ${propertyId} - Error: ${response.error}`
            });
            return;
        }

        const uploadTasks:UploadTask[] = [];
        const paths:string[] = [];
        images.forEach((image,index)=>{
            if(!!image.file){
                const path = `property/${response.propertyId}/${Date.now()}-${index}-${image.file.name}`;
                paths.push(path);
                const storageRef = ref(storage, path);
                uploadTasks.push(uploadBytesResumable(storageRef, image.file));
            }
        });

        await Promise.all(uploadTasks);
        await savePropertyImages({propertyId, images:paths}, token);

        toast.success("Success!",{
            description: "Property Created"
        });
        router.push("/admin-dashboard/properties");
    };
    
    
    return (
        <PropertyForm handleSubmit={handleSubmit} submitButtonLabel={<><PlusCircleIcon/> Add Property</>}/> 
    )
}