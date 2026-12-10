import { useEffect } from "react";

interface ScriptLoaderProps {
    src: string;
    id: string;
    dataAttributes?: Record<string, unknown>;
    onLoad?: () => void;
    onError?: (error: Event) => void;
}

export const ScriptLoader = ({ 
    src, 
    id, 
    dataAttributes, 
    onLoad, 
    onError 
}: ScriptLoaderProps) => {
    useEffect(() => {
        const existingScript = document.getElementById(id);
        if (existingScript) {
            onLoad?.();
            return;
        }

        const script = document.createElement('script');
        script.src = src;
        script.id = id;
        
        // Usa 'text/javascript' en lugar de 'module' para scripts tradicionales
        script.type = 'text/javascript'; 

        if (dataAttributes) {
            Object.entries(dataAttributes).forEach(([key, value]) => {
                script.dataset[key] = typeof value === 'object' 
                    ? JSON.stringify(value) 
                    : String(value);
            });
        }

        script.onload = () => onLoad?.();
        script.onerror = (error: any ) => onError?.(error);

        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, [src, id, dataAttributes, onLoad, onError]);
    
    return null;
}