"use client"
import { toast } from "sonner";
import { propertySchema } from "@/validation/propertySchema";
import { Form, useForm, Controller } from "react-hook-form";
import { Field, FieldGroup, FieldLabel, FieldError } from "./ui/field";
import { InputGroup, InputGroupAddon, InputGroupText, InputGroupTextarea } from "./ui/input-group";
import { Input } from "./ui/input";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { RefreshCw } from "lucide-react";
import MultiImageUpoader, { ImageUpload } from "./multi-image-uploader";


type Props = {
    submitButtonLabel: React.ReactNode;
    handleSubmit: (data: z.infer<typeof propertySchema>) => void;
    defaultValues?: z.infer<typeof propertySchema>;
}

export default function PropertyForm({handleSubmit, submitButtonLabel, defaultValues}:Props){
    const combinedDefaultValues:z.infer<typeof propertySchema> = {
        ...{
            address1: "",
            address2: "",
            city: "",
            state: "",
            zip: "",
            price: 0,
            description: "",
            bedrooms: 0,
            bathrooms: 0,
            status: "draft",
            images: []
        },
        ...defaultValues
    }
    
    
    type FormInput = z.input<typeof propertySchema>;
    type FormOutput = z.output<typeof propertySchema>;
    const form = useForm<FormInput, unknown, FormOutput>({
        resolver: zodResolver(propertySchema),
        defaultValues: combinedDefaultValues,
    })        
    
    const states = [
        { label: "Alabama", value: "AL" },
        { label: "Alaska", value: "AK" },
        { label: "Arizona", value: "AZ" },
        { label: "Arkansas", value: "AR" },
        { label: "California", value: "CA" },
        { label: "Colorado", value: "CO" },
        { label: "Connecticut", value: "CT" },
        { label: "Delaware", value: "DE" },
        { label: "District of Columbia", value: "DC" },
        { label: "Florida", value: "FL" },
        { label: "Georgia", value: "GA" },
        { label: "Hawaii", value: "HI" },
        { label: "Idaho", value: "ID" },
        { label: "Illinois", value: "IL" },
        { label: "Indiana", value: "IN" },
        { label: "Iowa", value: "IA" },
        { label: "Kansas", value: "KS" },
        { label: "Kentucky", value: "KY" },
        { label: "Louisiana", value: "LA" },
        { label: "Maine", value: "ME" },
        { label: "Maryland", value: "MD" },
        { label: "Massachusetts", value: "MA" },
        { label: "Michigan", value: "MI" },
        { label: "Minnesota", value: "MN" },
        { label: "Mississippi", value: "MS" },
        { label: "Missouri", value: "MO" },
        { label: "Montana", value: "MT" },
        { label: "Nebraska", value: "NE" },
        { label: "Nevada", value: "NV" },
        { label: "New Hampshire", value: "NH" },
        { label: "New Jersey", value: "NJ" },
        { label: "New Mexico", value: "NM" },
        { label: "New York", value: "NY" },
        { label: "North Carolina", value: "NC" },
        { label: "North Dakota", value: "ND" },
        { label: "Ohio", value: "OH" },
        { label: "Oklahoma", value: "OK" },
        { label: "Oregon", value: "OR" },
        { label: "Pennsylvania", value: "PA" },
        { label: "Rhode Island", value: "RI" },
        { label: "South Carolina", value: "SC" },
        { label: "South Dakota", value: "SD" },
        { label: "Tennessee", value: "TN" },
        { label: "Texas", value: "TX" },
        { label: "Utah", value: "UT" },
        { label: "Vermont", value: "VT" },
        { label: "Virginia", value: "VA" },
        { label: "Washington", value: "WA" },
        { label: "West Virginia", value: "WV" },
        { label: "Wisconsin", value: "WI" },
        { label: "Wyoming", value: "WY" },
    ]

    const statuses = [
        { label: "Draft", value: "draft" },
        { label: "For Sale", value: "for-sale" },
        { label: "Withdrawn", value: "withdrawn" },
        { label: "Sold", value: "sold" },
    ]

    return(
            <form id="propertyForm" onSubmit={form.handleSubmit(handleSubmit)}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <FieldGroup aria-disabled={form.formState.isSubmitting}>
                            <Controller
                                name="status"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="status">
                                        Status
                                    </FieldLabel>
                                    <Select items={statuses} {...field} onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent alignItemWithTrigger={true}>
                                            <SelectGroup>
                                            <SelectLabel>Status</SelectLabel>
                                            {statuses.map((item) => (
                                                <SelectItem key={item.value} value={item.value}>
                                                {item.label}
                                                </SelectItem>
                                            ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />
                            
                            <Controller
                                name="address1"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="address1">
                                        Address Line 1
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="address1"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Address line 1"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="address2"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="address1">
                                        Address Line 2
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="address2"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Address line 2"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="city"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="city">
                                        City
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="city"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="City"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="state"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="state">
                                        State
                                    </FieldLabel>
                                    <Select items={states} {...field} onValueChange={field.onChange} value={field.value}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent alignItemWithTrigger={true}>
                                            <SelectGroup>
                                            <SelectLabel>State</SelectLabel>
                                            {states.map((item) => (
                                                <SelectItem key={item.value} value={item.value}>
                                                {item.label}
                                                </SelectItem>
                                            ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="zip"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="zip">
                                        Zip Code
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id="zip"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="XXXXX"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />

                        </FieldGroup>
                    </div>
                    <div>
                        <FieldGroup aria-disabled={form.formState.isSubmitting}>
                            <Controller
                                name="price"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="price">
                                        Price
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        type="number"
                                        value={
                                            typeof field.value === "number" || typeof field.value === "string"
                                            ? field.value
                                            : ""
                                        }
                                        id="price"
                                        aria-invalid={!!fieldState.invalid}
                                        placeholder="Price"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="bedrooms"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="bedrooms">
                                        Bedrooms
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        type="number"
                                        value={
                                            typeof field.value === "number" || typeof field.value === "string"
                                            ? field.value
                                            : ""
                                        }
                                        id="bedrooms"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Number of Bedrooms"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="bathrooms"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="bathrooms">
                                        Bathrooms
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        
                                        value={
                                            typeof field.value === "number" || typeof field.value === "string"
                                            ? field.value
                                            : ""
                                        }
                                        id="bathrooms"
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Number of Bathrooms"
                                    />
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="description"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="description">
                                        Description
                                    </FieldLabel>
                                    <InputGroup>
                                        <InputGroupTextarea
                                            {...field}
                                            id="description"
                                            aria-invalid={fieldState.invalid}
                                            placeholder={'Description \n\nYou can use MarkUp in this field '}
                                            rows={10}
                                            className="min-h-40 resize-none"
                                        />
                                        <InputGroupAddon align="block-end">
                                            <InputGroupText className="tabular-nums">
                                                {field.value?.length?field.value?.length:0}/5000 characters
                                            </InputGroupText>
                                        </InputGroupAddon>
                                    </InputGroup>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                    </Field>
                                )}
                            />
                            
                        </FieldGroup>
                    </div>
                </div>
                
                <Controller
                    name="images"
                    control={form.control}
                    render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                        <MultiImageUpoader 
                            onImageChange={(images: ImageUpload[])=>{
                                form.setValue('images',images);
                            }} 
                            images={field.value}
                            urlFormatter={(image)=>{
                                if(!image.file){
                                    const url = `https://firebasestorage.googleapis.com/v0/b/property-search-d3738.firebasestorage.app/o/${encodeURIComponent(image.url)}?alt=media`;
                                    console.log(url);
                                    return url;
                                }
                                return image.url
                            }}
                            />
                        {fieldState.invalid && (
                            <FieldError errors={[fieldState.error]} />
                        )}
                        </Field>
                    )}
                />
                
                <div className=" flex justify-between w-full max-w-lg m-auto">
                    <Button type="button" variant="outline" onClick={()=>form.reset}>
                        <RefreshCw />Reset Form
                    </Button>
                    <Button type="button" form="propertyForm" onClick={form.handleSubmit(handleSubmit)} disabled={form.formState.isSubmitting}>
                        { submitButtonLabel }
                    </Button>
                </div>
            </form>
        
    )
}