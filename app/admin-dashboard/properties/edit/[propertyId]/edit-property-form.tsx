"use client"
import * as z from 'zod';
import { propertyDataSchema } from "@/validation/propertySchema";

import PropertyForm from "@/components/property-form";
import { Save } from "lucide-react";
import { useAuth } from "@/context/auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Property } from "@/types/property";
import { updateProperty } from "./actions";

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

    const handleSubmit = async (data: z.infer<typeof propertyDataSchema>) => {
        
        const authToken = await auth?.user?.getIdToken();
        
        
        if(!authToken){
            return;
        }

        const response = await updateProperty({...data, id}, authToken);

        if(!!response?.error){
            toast.error("Error!",{
                description: response.error
            });
            return;
        }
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