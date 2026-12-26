import { firestore, getTotalPages } from "@/firebase/server";
import { Property } from "@/types/property";
import { propertyStatus } from "@/types/propertyStatus";
import { io } from "next/cache";
import { connection } from "next/server";



type GetPropertiesOptions = {
    filters?: {
        minPrice?: number | null;
        maxPrice?: number | null;
        minBedrooms?: number | null;
        minBathrooms?: number | null;
        status?: propertyStatus[] | null;
    },
    pagination?:{
        pageSize?: number;
        page?: number;
    }
}

export const getProperties = async (options?:GetPropertiesOptions) => {
    await io();
    const page = options?.pagination?.page || 1;
    const pageSize = options?.pagination?.pageSize || 10;
    const {minPrice, maxPrice, minBedrooms, minBathrooms, status} = options?.filters || {};

    let propertiesQuery = firestore.collection("properties").orderBy("updated","desc");

    if (minPrice !== null && minPrice !== undefined){
        propertiesQuery = propertiesQuery.where("price",">=",minPrice);
    }

    if (maxPrice !== null && maxPrice !== undefined){
        propertiesQuery = propertiesQuery.where("price","<=",maxPrice);
    }

    if (minBedrooms !== null && minBedrooms !== undefined){
        propertiesQuery = propertiesQuery.where("bedrooms",">=",minBedrooms);
    }

    if (minBathrooms !== null && minBathrooms !== undefined){
        propertiesQuery = propertiesQuery.where("bathrooms",">=",minBathrooms);
    }

    if(status){
        propertiesQuery = propertiesQuery.where("status","in",status);
    }

    const totalPages = await getTotalPages(propertiesQuery, pageSize);

    const propertiesSnapshot = await propertiesQuery.limit(pageSize).offset((page - 1) * pageSize).get();

    const properties = propertiesSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    } as Property));

    return {data: properties, totalPages};
}

export const getPropertyById = async (propertyId: string) => {
    await connection();
    const propertySnapshot = await firestore.collection("properties").doc(propertyId).get();
    const propertyData = {id: propertySnapshot.id, ...propertySnapshot.data()} as Property;
    return propertyData;
}