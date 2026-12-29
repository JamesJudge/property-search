import PropertyStatusBadge from "@/components/property-status-badge";
import { Button } from "@/components/ui/button";
import { getPropertyById } from "@/data/properties";
import { BathIcon, BedIcon } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { formatCurrency } from "@/lib/utils";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";
import BackButton from "@/components/back-button";
import { urlFormatter } from "@/lib/utils";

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

    //const addressLines = [property.address1,property.address2,property.city, property.state, property.zip].filter(line=>!!line);

    return(
        <div className="grid grid-cols-[1fr_450px]">
            <div>
                {!!property.images && property.images.length > 0 && 
                <Carousel className="w-full">
                    <CarouselContent className="">
                        {property.images.map((image,index)=>(
                        <CarouselItem key={image}>
                            <div className="relative h-[50vh] min-h-80">
                                <Image src={urlFormatter(image)} fill alt={`Image ${index+1}`} className="object-cover"/>
                            </div>
                        </CarouselItem>
                        ))}
                    </CarouselContent>
                    {property.images.length > 1 && (
                        <>
                            <CarouselPrevious className="translate-x-15 size-12"/>
                            <CarouselNext className="-translate-x-15 size-12"/>
                        </>
                    )}
                </Carousel>
                }
                <div className="property-description max-w-3xl mx-auto py-10 px-4">
                    <BackButton/>
                    <ReactMarkdown>{property.description}</ReactMarkdown>
                </div>
            </div>
            <div className="bg-sky-200 h-screen sticky top-0 grid place-items-center p-10">
                <div className="flex flex-col gap-10 w-full">
                    <PropertyStatusBadge status={property.status} className=""/>
                    <h1 className="text-4xl font-semibold">
                        <div>{property.address1}{property.address2?`<br/>${property.address2}`:''}</div>
                        <div>{property.city}, {property.state} {property.zip}</div>
                    </h1>
                    <h2 className="text-3xl font-light">{formatCurrency(property.price)}</h2>
                    <div className="flex gap-10">
                        <div className="flex gap-2"><BedIcon/> {property.bedrooms} Bedrooms</div>
                        <div className="flex gap-2"><BathIcon/> {property.bathrooms} Bathrooms</div>
                    </div>
                </div>
            </div>
        </div>
    );

}