"use client"

import { BlockNoteEditor,PartialBlock } from "@blocknote/core";
// import { BlockNoteViewRaw,useCreateBlockNote } from "@blocknote/react";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine"; // Import from mantine
// import "@blocknote/core/style.css";
import "@blocknote/mantine/style.css"; // Use mantine styles
import { useTheme } from "next-themes";

import { useEdgeStore } from "@/lib/edgestore";

interface EditorProps {
    onChange: (value:string) => void;
    initialContent?: string;
    editable?: boolean;
}

const Editor = ({
    onChange,
    initialContent,
    editable
} : EditorProps) => {


    const { resolvedTheme } = useTheme();
    const { edgestore} = useEdgeStore();

    const handleUpload = async (file: File) => {
        const response = await edgestore.publicFiles.upload({
            file
        });
    
        return response.url;
    }


    const editor: BlockNoteEditor = useCreateBlockNote({
        initialContent: initialContent ? JSON.parse(initialContent) as PartialBlock[] : undefined,
        uploadFile: handleUpload
    })

    return (
        <div>
            <BlockNoteView
                editor={editor}
                editable={editable}
                theme={resolvedTheme === "dark" ? "dark" : "light"}
                onChange={()=>{
                    onChange(JSON.stringify(editor.document, null, 2))
                }}
            />
        </div>
    )
}

export default Editor; 