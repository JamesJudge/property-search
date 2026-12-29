import FiltersForm from "@/components/filters-form";
import { Breadcrumbs } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProperties } from "@/data/properties";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { urlFormatter, formatCurrency } from "@/lib/utils";
import { HomeIcon, BedIcon, BathIcon } from "lucide-react";

export const instant = false;

export default async function PropertiesPage({
    searchParams
}:{
    searchParams: Promise<any>
}){

    const searchParamsValues = await searchParams;

    const parsedPage = parseInt(searchParamsValues?.page);
    const parsedPageSize = parseInt(searchParamsValues?.pageSize);
    const parsedMinPrice = parseInt(searchParamsValues?.minPrice);
    const parsedMaxPrice = parseInt(searchParamsValues?.maxPrice);
    const parsedMinBedrooms = parseInt(searchParamsValues?.minBedrooms);
    const parsedMinBathrooms = parseInt(searchParamsValues?.minBathrooms);

    const page = isNaN(parsedPage) ? 1 : parsedPage;
    const pageSize = isNaN(parsedPageSize) ? 10 : parsedPageSize;
    const minPrice = isNaN(parsedMinPrice) ? null : parsedMinPrice;
    const maxPrice = isNaN(parsedMaxPrice) ? null : parsedMaxPrice;
    const minBedrooms = isNaN(parsedMinBedrooms) ? null : parsedMinBedrooms;
    const minBathrooms = isNaN(parsedMinBathrooms) ? null : parsedMinBathrooms;

    const {data, totalPages} = await getProperties({
        pagination: {
            page,
            pageSize
        },
        filters:{
            minPrice,
            maxPrice,
            minBedrooms,
            minBathrooms,
            status: ["for-sale"],
        }
    });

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
            <Card className="mt-4">
                <CardHeader>
                    <CardContent>
                        <Suspense>
                            <FiltersForm/>
                        </Suspense>
                    </CardContent>
                </CardHeader>
            </Card>
            <div className="grid grid-cols-3 mt-5 gap-5">
                {data.map(property=>{
                    //const addressLines = [property.address1,property.address2,property.city, property.state, property.zip].filter(line=>!!line);
                    return(
                    <Card key={property.id} className="overflow-hidden">
                        <CardContent className=" ">
                            <div className="h-40 relative bg-sky-50 text-zinc-400 flex flex-col items-center justify-center-safe">
                                {!!property.images && property.images.length > 0 &&
                                    <Image fill className="object-cover" src={urlFormatter(property.images[0])} alt="Thumbnail" />
                                }
                                {(!property.images  || property.images.length == 0) &&
                                    <><HomeIcon /><small>No Image</small></>
                                }
                            </div>
                            <div className="text-sky-800 mt-5">
                                <p>{property.address1}</p>
                                <p>{property.city}, {property.state}</p>
                                <h2 className="text-lg font-light mt-5">{formatCurrency(property.price)}</h2>
                                <div className="flex gap-5 mt-5">
                                    <div className="flex gap-2"><BedIcon/> {property.bedrooms} Beds</div>
                                    <div className="flex gap-2"><BathIcon/> {property.bathrooms} Baths</div>
                                </div>
                                <Button type="button" className="w-full mt-5"><Link href={`/property/${property.id}`}>View Listing</Link></Button>
                            </div>
                        </CardContent>
                    </Card>
                );})}
            </div>
            <div className="flex justify-center-safe mt-4 gap-2">
                {Array.from({length: totalPages}).map((_,i)=>{
                    const newSearchParams = new URLSearchParams();
                    if(minPrice){
                        newSearchParams.set("minPrice",minPrice.toString());
                    }

                    if(maxPrice){
                        newSearchParams.set("maxPrice",maxPrice.toString());
                    }

                    if(minBedrooms){
                        newSearchParams.set("minBedrooms",minBedrooms.toString());
                    }

                    if(minBathrooms){
                        newSearchParams.set("minBathrooms",minBathrooms.toString());
                    }

                    if(pageSize){
                        newSearchParams.set("pageSize",pageSize.toString());
                    }

                    newSearchParams.set("page",(i+1).toString());
                    return (
                    <Button key={i} variant={page==(i+1)?'secondary':'default'} className={'mx-1'}>
                        <Link href={`/property-search?${newSearchParams.toString()}`}>{i+1}</Link>
                    </Button>
                );})}
            </div>
        </div>
    );
}