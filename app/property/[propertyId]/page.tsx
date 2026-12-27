import { getPropertyById } from "@/data/properties";
export const instant = false;
export default async function EditPropertyPage({params}:{params:Promise<any>}){
    
    const paramsValue = await params;
    const property = await getPropertyById(paramsValue.propertyId);

    const breadcrumbs = [
        {
            label: 'Admin',
            href: "/admin-dashboard"
        },
        {
            label: 'Properties',
            href: "/admin-dashboard/properties"
        },
        {
            label: 'Edit',
        },   
    ];

    return(<div>property: {property.id}</div>);

}