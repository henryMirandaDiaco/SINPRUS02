import { createContext } from "react";
import { I_Persona } from "./ProvideTest";


export const TestContext = createContext<I_Persona>( { } as I_Persona );