"use client"

import { Children, useRef } from "react";
import { Button } from "./ui/button";
import { DragDropContext, Draggable, Droppable, DropResult } from '@hello-pangea/dnd';
import Image from "next/image";
import { Badge } from "./ui/badge";
import { MoveIcon, XIcon } from "lucide-react";

export type ImageUpload = {
    id: string;
    url: string;
    file?: File;
}

type Props = {
    images?: ImageUpload[];
    onImageChange: (images: ImageUpload[]) => void;
    urlFormatter?: (image: ImageUpload) => string;
}

export default function MultiImageUpoader({images=[], onImageChange, urlFormatter}:Props){
    const uploadInputRef = useRef<HTMLInputElement | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        const newImages = files.map((file,index)=>{
            return({
                id: `${Date.now()}-$${index}-${file.name}`,
                url: URL.createObjectURL(file),
                file,
            });
        });
        onImageChange([...images, ...newImages]);
    }

    const handleDragEnd = (result: DropResult) => {
        if(!result.destination){
            return;
        }

        const items = Array.from(images);
        const [reorderedImage] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedImage);
        onImageChange(items);
    }

    const handleDeleteImage = (id: string) => {
        const updatedImages = images.filter(image => image.id != id)
        onImageChange(updatedImages);
    }

    return (
        <div className="w-full max-w-xl mx-auto p-4 justify-items-center">
            <input ref={uploadInputRef} type="file" multiple accept="image/*" className="hidden" onChange={handleInputChange}/>
            <Button type="button" className="w-full" variant={'outline'} onClick={()=>uploadInputRef?.current?.click()}>
                Upload Images
            </Button>
            <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="property-images" direction="vertical">
                    {(provided)=>(
                        <div {...provided.droppableProps} ref={provided.innerRef} className="w-full max-w-lg">
                            {images.map((image, index)=>(
                                <Draggable key={image.id} draggableId={image.id} index={index}>
                                    {(provided)=>(
                                        <div 
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        ref={provided.innerRef}
                                        className="relative p-2 "
                                        >
                                            <div className="bg-gray-100 gap-2 flex rounded-lg items-center   w-full max-w-lg">
                                                <div className="size-16 rounded-lg overflow-hidden relative">
                                                    <Image src={urlFormatter ? urlFormatter(image) : image.url} alt="" fill className="object-cover" unoptimized/>
                                                </div>
                                                <div className="grow">
                                                    <p>Image {index + 1}</p>
                                                    {index === 0 && 
                                                        <Badge variant={'success'}>Featured Image</Badge>
                                                    }
                                                </div>
                                                <div className="flex items-center p-2">
                                                    <Button type="button" variant={'secondary'} className="text-red-500 p-2" onClick={()=>handleDeleteImage(image.id)}>
                                                        <XIcon/>
                                                    </Button>
                                                    <div className="text-gray-500">
                                                        <MoveIcon/>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>
        </div>
    )
}