import { FC } from 'react'
import { TestContext } from './testContext';

export interface I_ProviderParams {
    children: JSX.Element | JSX.Element[];
    persona: I_Persona;
}

export interface I_Persona {
    nombre: string;
    paterno: string;
    materno: string;
    edad: number;
}

export const ProviderTest:FC<I_ProviderParams> = ({ children, persona }) => {
    return (
        <TestContext.Provider value={persona } >
            {children}
        </TestContext.Provider>
    )
}
