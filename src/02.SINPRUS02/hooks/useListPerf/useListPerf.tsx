import { useQuery } from "@tanstack/react-query"
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv";
import { useContext, useEffect, useState } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { I_Perf } from "../../interfaces/I_SINPRUS02";
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers";

interface I_useListPerf {
    PRMT_KEYQ_LIST_PERF: string;
    PRMT_CODI_PERF: number;
}

export const useListPerf = ( { PRMT_KEYQ_LIST_PERF, PRMT_CODI_PERF } : I_useListPerf ) => {
    
    const { notf_cx } = useContext(RenuevoContext)
    const { SINPRUS02_GET_LIST_PERF } = SINPRUS02Serv();

    const [LIST_SIN_PERF, setLIST_SIN_PERF] = useState<I_Perf[]>([])

    const SINPRUS02_QUERY_GET_LIST_PERF = useQuery({
        queryKey: [PRMT_KEYQ_LIST_PERF, PRMT_CODI_PERF],
        queryFn: () => SINPRUS02_GET_LIST_PERF({ PRMT_CODI_PERF }),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always"
    })    

    useEffect(() => {
        if(SINPRUS02_QUERY_GET_LIST_PERF.isError){
            // ResponseServerDataError("Error al Consumir el servicio", notf_cx)
            ResponseServerDataError(SINPRUS02_QUERY_GET_LIST_PERF.error, notf_cx)
        }

        if( SINPRUS02_QUERY_GET_LIST_PERF.isSuccess ){
            if(SINPRUS02_QUERY_GET_LIST_PERF.data){
                if(SINPRUS02_QUERY_GET_LIST_PERF.data.data.estado === 1){
                    setLIST_SIN_PERF([])
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_LIST_PERF.data, notf_cx)
                }
                
                if(SINPRUS02_QUERY_GET_LIST_PERF.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles == null){
                        setLIST_SIN_PERF([])
                    }else{
                        setLIST_SIN_PERF(SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles)
                    }
                }

            }
        }
    }, [SINPRUS02_QUERY_GET_LIST_PERF.data, SINPRUS02_QUERY_GET_LIST_PERF.error])

    return {
        LIST_SIN_PERF_isLoading: SINPRUS02_QUERY_GET_LIST_PERF.isLoading,
        LIST_SIN_PERF_isFetched: SINPRUS02_QUERY_GET_LIST_PERF.isFetched,
        LIST_SIN_PERF_isPending: SINPRUS02_QUERY_GET_LIST_PERF.isPending,
        LIST_SIN_PERF_isRefetchError: SINPRUS02_QUERY_GET_LIST_PERF.isRefetchError,
        LIST_SIN_PERF_isError: SINPRUS02_QUERY_GET_LIST_PERF.isError,
        LIST_SIN_PERF
    }
}
