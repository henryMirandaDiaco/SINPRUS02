import { FC } from 'react'
import { I_AcciContext } from './IContextAcci';
import { ContextAccion } from './ContextAcci';

interface I_ProviderAcci {
    children: JSX.Element | JSX.Element[];
    acciHook: I_AcciContext;
}

export const ProviderAcci:FC<I_ProviderAcci> = ({ children, acciHook }) => {
    return (
        <ContextAccion.Provider value={ acciHook } >
            {children}
        </ContextAccion.Provider>
    )
}
