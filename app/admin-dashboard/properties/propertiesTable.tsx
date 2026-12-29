import PropertyStatusBadge from "@/components/property-status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell, TableFooter } from "@/components/ui/table";
import { getProperties } from "@/data/properties";
import { formatCurrency } from "@/lib/utils";
import { EyeIcon, PencilIcon } from "lucide-react";
import Link from "next/link";

export default async function PropertiesTable({page = 1, pageSize = 10}:{page?: number; pageSize: number;}) {
    const { data, totalPages } = await getProperties({
        pagination: {
            page,
            pageSize,
        }
    });
    
    return (
        <>
        {!data || data.length == 0 &&
            <h1 className="text-center text-zinc-400 py-20 font-bold text-3xl">You have no properties. <br/>Click the button above to add a property.</h1>
        }
        {!!data && 
            <Table className="mt-5">
                <TableHeader>
                    <TableRow>
                        <TableHead>
                            Address
                        </TableHead>
                        <TableHead>
                            List Price
                        </TableHead>
                        <TableHead>
                            Status
                        </TableHead>
                        <TableHead/>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((property)=>{
                        const address = [
                            property.address1,
                            property.address2,
                            property.city,
                            property.state,
                            property.zip
                        ]
                        .filter((addressLine)=>!!addressLine)
                        .join(", ");
                        
                        return(
                            <TableRow key={property.id}>
                                <TableCell>{address}</TableCell>
                                <TableCell>{formatCurrency(property.price)}</TableCell>
                                <TableCell><PropertyStatusBadge status={property.status} className=""/></TableCell>
                                <TableCell className="flex justify-end gap-1">
                                    <Button variant={'outline'} size={'sm'}>
                                        <Link href={`/property/${property.id}`}>
                                            <EyeIcon/>
                                        </Link>
                                    </Button>
                                    <Button variant={'outline'} size={'sm'}>
                                        <Link href={`/admin-dashboard/properties/edit/${property.id}`}>
                                            <PencilIcon/>
                                        </Link>
                                    </Button>
                                </TableCell>
                            </TableRow>
                        )
                    })}
                </TableBody>
                <TableFooter>
                    <TableRow>
                        <TableCell colSpan={4} className="text-center">
                            {Array.from({length: totalPages}).map((_,i)=>(
                                <Button key={i} variant={page==(i+1)?'secondary':'default'} className={'mx-1'}>
                                    <Link href={`/admin-dashboard/properties?page=${i+1}&pageSize=${pageSize}`}>{i+1}</Link>
                                </Button>
                            ))}
                        </TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        }
        </>
    );
}