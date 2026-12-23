import { createContext } from "react";
import { I_TestContext } from "./ProvideTest";


export const TestContext = createContext<I_TestContext | undefined
>(undefined);