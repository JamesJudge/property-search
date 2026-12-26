import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Field } from '@/components/ui/field'
import { Button } from "@/components/ui/button";
import NewPropertyForm from "./new-property-form";

export default function NewPropertyPage(){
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
            label: 'New',
            href: "/admin-dashboard/properties/new"
        },   
    ];

    const f = ()=>alert('reset form');

    return (
        <div className="flex flex-col min-h-screen">
            <Breadcrumbs items={breadcrumbs}/>
            <Card className="mt-2">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold">
                        New Property
                    </CardTitle>
                    <CardDescription className="text-lg text-gray-600">
                        Add a new property
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <NewPropertyForm/>
                </CardContent>
            </Card>
        </div>
    );
}
