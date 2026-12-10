import { useQuery } from "@tanstack/react-query";
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv";
import { useContext, useEffect, useState } from "react";
import { I_LIST_PROP } from "../../interfaces/I_SINPRUS02";
import { RenuevoContext } from "../../../01.dynasty/context";
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers";

interface I_useListPropPerf {
    PRMT_CODI_CARG: number;
    PRMT_KEYQ_LIST_SUPE: string;
}

export const useListPropPerf = ( { PRMT_CODI_CARG, PRMT_KEYQ_LIST_SUPE }: I_useListPropPerf ) => {
    
    const { notf_cx } = useContext(RenuevoContext);
    const { SINPRUS02_GET_PROP_LIST } = SINPRUS02Serv();

    const [PROP_SIN_LIST, setPROP_SIN_LIST] = useState<I_LIST_PROP[]>([])


    const SINPRUS02_QUERY_GET_PROP_LIST = useQuery({
        queryKey: [ PRMT_KEYQ_LIST_SUPE, PRMT_CODI_CARG ],
        queryFn: () => SINPRUS02_GET_PROP_LIST( { PRMT_CODI_CARG } ),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always",
    })

    useEffect(() => {
        if(SINPRUS02_QUERY_GET_PROP_LIST.isError){
            // ResponseServerDataError("Error al Consumir el servicio", notf_cx)
            ResponseServerDataError(SINPRUS02_QUERY_GET_PROP_LIST.error, notf_cx)
        }
        if( SINPRUS02_QUERY_GET_PROP_LIST.isSuccess ){
            if(SINPRUS02_QUERY_GET_PROP_LIST.data){

                if(SINPRUS02_QUERY_GET_PROP_LIST.data.data.estado === 1){
                    setPROP_SIN_LIST([])
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_PROP_LIST.data, notf_cx)
                }

                if(SINPRUS02_QUERY_GET_PROP_LIST.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_PROP_LIST.data.data.cargosSuperiores == null){
                        setPROP_SIN_LIST([])
                    }else{
                        setPROP_SIN_LIST(SINPRUS02_QUERY_GET_PROP_LIST.data.data.cargosSuperiores)
                    }
                }
            }
        }
    }, [ SINPRUS02_QUERY_GET_PROP_LIST.data, SINPRUS02_QUERY_GET_PROP_LIST.error ])

    return {
        PROP_SIN_LIST_isLoading: SINPRUS02_QUERY_GET_PROP_LIST.isLoading,
        PROP_SIN_LIST_isFetched: SINPRUS02_QUERY_GET_PROP_LIST.isFetched,
        PROP_SIN_LIST_isPending: SINPRUS02_QUERY_GET_PROP_LIST.isPending,
        PROP_SIN_LIST_isRefetchError: SINPRUS02_QUERY_GET_PROP_LIST.isRefetchError,
        PROP_SIN_LIST_isError: SINPRUS02_QUERY_GET_PROP_LIST.isError,
        PROP_SIN_LIST
    }
}
