"use client"
import * as z from 'zod';
import { propertySchema } from "@/validation/propertySchema";
import PropertyForm from "@/components/property-form";
import { Save } from "lucide-react";
import { useAuth } from "@/context/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Property } from "@/types/property";
import { updateProperty } from "./actions";
import { deleteObject, ref, uploadBytesResumable, UploadTask } from "firebase/storage";
import { storage } from '@/firebase/client';
import { savePropertyImages } from "../../actions";

type Props = Property;

export default function EditPropertyForm({
    id, 
    address1, 
    address2, 
    city, 
    state, 
    zip, 
    price, 
    bedrooms, 
    bathrooms, 
    description, 
    status,
    images=[]
}:Props){
    const auth = useAuth();
    const router = useRouter();

    const handleSubmit = async (data: z.infer<typeof propertySchema>) => {
        
        const authToken = await auth?.user?.getIdToken();
        
        
        if(!authToken){
            return;
        }

        const {images: newImages, ...rest} = data;

       const response = await updateProperty({...rest, id} as Property, authToken);

        if(!!response?.error){
            toast.error("Error!",{
                description: response.message
            });
            return;
        }

        const storageTasks: (UploadTask | Promise<void>)[] = [];
        const imagesToDelete = images.filter(image=>!newImages.find(newImage=>image===newImage.url));
        const paths:string[] = [];

        imagesToDelete.forEach(image=>{
            storageTasks.push(deleteObject(ref(storage,image)));
        });

        newImages.forEach((image,index)=>{
            if(!!image.file){
                const path = `property/${id}/${Date.now()}-${index}-${image.file.name}`;
                paths.push(path);
                const storageRef = ref(storage, path);
                storageTasks.push(uploadBytesResumable(storageRef, image.file));
            }else{
                paths.push(image.url);
            }
        });

        await Promise.all(storageTasks);
        await savePropertyImages({propertyId: id, images: paths},authToken);

        toast.success("Success!",{
            description: "Property Updated"
        });
        router.push("/admin-dashboard/properties");
        
    };
    
    
    return (
        <PropertyForm handleSubmit={handleSubmit} submitButtonLabel={<><Save/> Save Property</>} defaultValues={
            {
                address1, 
                address2, 
                city, 
                state, 
                zip, 
                price, 
                bedrooms, 
                bathrooms, 
                description, 
                status,
                images: images.map(image => ({
                    id: image,
                    url: image,
                }))
            }}/> 
    )
}