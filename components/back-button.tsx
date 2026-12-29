"use client"
import { Button } from "./ui/button";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BackButton(){
    const router = useRouter();

    return (
        <Button type="button" variant="link" className="flex justify-start" onClick={()=>router.back()}>
            <Link href={'/'} className="flex items-center justify-end gap-2">
                <ArrowLeftIcon/> Back
            </Link>
        </Button>
    )
}