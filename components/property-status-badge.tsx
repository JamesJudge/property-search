import { propertyStatus } from "@/types/propertyStatus";
import { Badge } from "./ui/badge";

const statusLabel = {
    "for-sale": "For Sale",
    "withdrawn": "Withdrawn",
    "draft": "Draft",
    "sold": "Sold",
}

const variantName:{[key:string]:"primary" | "destructive" | "secondary" | "success"} = {
    "for-sale": "primary",
    "withdrawn": "destructive",
    "draft": "secondary",
    "sold": "success",
}

export default function PropertyStatusBadge({status, className}:{status:propertyStatus, className:string}, ){
    const label = statusLabel[status];
    const variant = variantName[status];
    
    return (
        <Badge variant={variant} className={className}>{label}</Badge>
    );
}