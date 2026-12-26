"use client"
import * as React from "react";
import * as z from 'zod';
import { propertyDataSchema } from "@/validation/propertySchema";

import PropertyForm from "@/components/ui/property-form";
import { PlusCircleIcon } from "lucide-react";
import { useAuth } from "@/context/auth";
import { saveNewProperty } from "./actions";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


export default function NewPropertyForm(){
    const auth = useAuth();
    const router = useRouter();

    const handleSubmit = async (data: z.infer<typeof propertyDataSchema>) => {
        const token = await auth?.user?.getIdToken();
        
        if(!token){
            return;
        }

        const response = await saveNewProperty(data,token);
        if(!!response.error){
            toast.error("Error!",{
                description: response.error
            });
            return;
        }
        toast.success("Success!",{
            description: "Property Created"
        });
        router.push("/admin-dashboard/properties");
    };
    
    
    return (
        <PropertyForm handleSubmit={handleSubmit} submitButtonLabel={<><PlusCircleIcon/> Add Property</>}/> 
    )
}