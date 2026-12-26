import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { HomeIcon, ChartNoAxesCombined, Mail, CircleDollarSign } from "lucide-react";
import Link from "next/link";

export default function AdminDashboardPage() {
    const breadcrumbs = [
        {
            label: 'Admin',
            href: "/admin-dashboard"
        },
        
    ];

    return (
        <div className="flex flex-col min-h-screen ">
            <Breadcrumbs items={breadcrumbs}/>
            <h1 className="text-4xl font-bold mt-6">Admin Dashboard</h1>
            <p className="text-lg text-gray-600">Welcome to the admin dashboard!</p>
            <div className="flex flex-row justify-between flex-wrap">
                <Button className="inline-flex justify-baseline items-center pl-2 gap-2 mt-4 w-56!">
                    <Link href="admin-dashboard/properties" className="inline-flex pl-2 gap-2"><HomeIcon/> Manage Properties</Link>
                </Button>
                <Button className="inline-flex justify-baseline items-center pl-2 gap-2 mt-4 w-56!">
                    <Link href="admin-dashboard/viewing-requests" className="inline-flex pl-2 gap-2"><Mail /> Viewing Requests</Link>
                </Button>
                <Button className="inline-flex justify-baseline items-center pl-2 gap-2 mt-4 w-56!">
                    <Link href="admin-dashboard/sales-report" className="inline-flex pl-2 gap-2"><ChartNoAxesCombined /> Sales Report</Link>
                </Button>
                <Button className="inline-flex justify-baseline items-center pl-2 gap-2 mt-4 w-56!">
                    <Link href="admin-dashboard/sales-report" className="inline-flex pl-2 gap-2"><CircleDollarSign /> Marketing</Link>
                </Button>
            </div>
            
        </div>
    );
}
