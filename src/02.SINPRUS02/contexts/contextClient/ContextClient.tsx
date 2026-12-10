import { createContext } from "react";
import { I_ClientQuery } from "./IContextClient";

export const ContextClient = createContext<I_ClientQuery>( { } as I_ClientQuery );
