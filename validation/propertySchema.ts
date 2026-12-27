import z from 'zod';

export const propertyDataSchema = z.object({
    address1: z.string().min(1,"Address Line 1 is Required"),
    address2: z.string().optional(),
    city: z.string().min(3,"City is required to be at least 3 characters"),
    state: z.string().min(2, "State should be 2 character abbreviation").max(2,"State should be 2 character abbreviation"),
    zip: z.string().min(5,"Zip code should be a minimum of 5 characters"),
    price: z.coerce.number().positive("Price must be a positive number"),
    description: z.string().min(40, "Description must be at least 40 characters").max(1000,"Maximum descriptoin length is 1000 characters including any markup"),
    bedrooms: z.coerce.number().min(0,"Bedrooms must be 0 or greater number"),
    bathrooms: z.coerce.number().min(0,"Bathrooms must be 0 or greater number"),
    status: z.enum(["draft","for-sale","withdrawn","sold"]),
});

export const propertyImagesSchema = z.object({
    images: z.array(z.object({
        id: z.string(),
        url: z.string(),
        file: z.instanceof(File).optional(),
    }))
});

export const propertySchema = propertyDataSchema.and(propertyImagesSchema);