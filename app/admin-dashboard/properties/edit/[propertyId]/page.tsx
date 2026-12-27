import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Field } from '@/components/ui/field'
import { Button } from "@/components/ui/button";
import EditPropertyForm from "./edit-property-form";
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

    const f = ()=>alert('reset form');

    return (
        <div className="flex flex-col min-h-screen">
            <Breadcrumbs items={breadcrumbs}/>
            <Card className="mt-2">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold">
                        Edit Property
                    </CardTitle>
                    <CardDescription className="text-lg text-gray-600">
                        Edit a property record
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <EditPropertyForm 
                    id={property.id} 
                    address1={property.address1} 
                    address2={property.address2} 
                    city={property.city} 
                    state={property.state} 
                    zip={property.zip} 
                    price={property.price} 
                    bedrooms={property.bedrooms} 
                    bathrooms={property.bathrooms} 
                    description={property.description} 
                    status={property.status} 
                    images={property.images || []}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
