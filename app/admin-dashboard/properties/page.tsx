import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { PlusCircleIcon } from "lucide-react";
import Link from "next/link";
import PropertiesTable from "./propertiesTable";
import { use, Suspense } from 'react';

export const instant = false;

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default function PropertiesPage({ searchParams }: Props){
    const resolvedParams = use(searchParams);
    const page = resolvedParams.page ? parseInt(resolvedParams.page[0]) : 1;
    const pageSize = resolvedParams.pageSize ? parseInt(resolvedParams.pageSize[0]) : 10;

    const breadcrumbs = [
        {
            label: 'Admin',
            href: "/admin-dashboard"
        },
        {
            label: 'Properties',
            href: "/admin-dashboard/properties"
        },  
    ];

    

    return (
        <div className="flex flex-col min-h-screen">
            <Breadcrumbs items={breadcrumbs}/>
            <h1 className="text-4xl font-bold mt-6">Properties</h1>
            <p className="text-lg text-gray-600">Add, Edit or Delete a Property</p>
            <Button className="inline-flex pl-2 gap-2 mt-4 w-48!">
                <Link href="/admin-dashboard/properties/new" className="inline-flex pl-2 gap-2"><PlusCircleIcon/> New Property</Link>
            </Button>
            <Suspense fallback={<p>Loading...</p>}>
                <PropertiesTable page={page} pageSize={pageSize}/>
            </Suspense>
            
        </div>
    );
}