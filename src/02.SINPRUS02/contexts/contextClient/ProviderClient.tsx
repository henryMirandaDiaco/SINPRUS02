import { FC } from "react"
import { ContextClient } from "./ContextClient"
import { I_ClientQuery } from "./IContextClient";

interface I_ProviderClient {
    children: JSX.Element | JSX.Element[];
    queClient: I_ClientQuery;
}

export const ProviderClient:FC<I_ProviderClient> = ({ children, queClient }) => {
    return (
        <ContextClient.Provider value={ {  queryClient: queClient.queryClient } }>
            {
                children
            }
        </ContextClient.Provider>
    )
}
