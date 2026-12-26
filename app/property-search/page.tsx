import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PropertiesPage(){
    const breadcrumbs = [
        {
            label: 'Home',
            href: "/"
        },
        {
            label: 'Property Search',
            href: "/property-search"
        },  
    ];

    return (
        <div className="flex flex-col min-h-screen">
            <Breadcrumbs items={breadcrumbs}/>
            <h1 className="text-4xl font-bold mt-6">Property Search</h1>
            <p className="text-lg text-gray-600">Search our property database and find the perfect home for you.</p>
            
        </div>
    );
}