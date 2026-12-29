"use client"

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { Field, FieldGroup, FieldLabel, FieldError } from "./ui/field";
import { InputGroup, InputGroupAddon, InputGroupText, InputGroupTextarea } from "./ui/input-group";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import z from "zod";
import { Form } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";

const formSchema = z.object({
    minPrice: z.string().optional(),
    maxPrice: z.string().optional(),
    minBedrooms: z.string().optional(),
    minBathrooms: z.string().optional(),
})

export default function FiltersForm(){
    const router = useRouter();
    const searchParams = useSearchParams();
    
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            minPrice: searchParams.get("minPrice") ?? "",
            maxPrice: searchParams.get("maxPrice") ?? "",
            minBedrooms: searchParams.get("minBedrooms") ?? "",
            minBathrooms: searchParams.get("minBathrooms") ?? "",
        }
    })

    const handleSubmit = async (data: z.infer<typeof formSchema>) => {
        console.log(data);
        const newSearchParams = new URLSearchParams();
        
        if(data.minPrice){
            newSearchParams.set("minPrice",data.minPrice);
        }

        if(data.maxPrice){
            newSearchParams.set("maxPrice",data.maxPrice);
        }

        if(data.minBedrooms){
            newSearchParams.set("minBedrooms",data.minBedrooms);
        }

        if(data.minBathrooms){
            newSearchParams.set("minBathrooms",data.minBathrooms);
        }

        newSearchParams.set("page","1");

        router.push(`/property-search?${newSearchParams.toString()}`)
    }
    return (
        
        <form onSubmit={form.handleSubmit(handleSubmit)} className="grid grid-cols-5 gap-2">
            <Controller
                name="minBedrooms"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="minBedrooms">
                        Min Bedrooms
                    </FieldLabel>
                    <Input
                        {...field}
                        id="minBedrooms"
                        aria-invalid={fieldState.invalid}
                        placeholder="Min Bedrooms"
                    />
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />
            
            <Controller
                name="minBathrooms"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="minBathrooms">
                        Min Bathrooms
                    </FieldLabel>
                    <Input
                        {...field}
                        id="minBathrooms"
                        aria-invalid={fieldState.invalid}
                        placeholder="Min Bathrooms"
                    />
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />

            <Controller
                name="minPrice"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="minPrice">
                        Min Price
                    </FieldLabel>
                    <Input
                        {...field}
                        id="minPrice"
                        aria-invalid={fieldState.invalid}
                        placeholder="Min Price"
                    />
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />

            <Controller
                name="maxPrice"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="maxPrice">
                        Max Price
                    </FieldLabel>
                    <Input
                        {...field}
                        id="maxPrice"
                        aria-invalid={fieldState.invalid}
                        placeholder="Max Price"
                    />
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
            />
            <div className="flex items-end">
                <Button type="submit" className="w-full">Search</Button>
            </div>
            
        </form>
    );
}