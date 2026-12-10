import { useContext, useEffect, useState } from "react"
import { I_DATA_MODU } from "../../interfaces/I_SINPRUS02"
import { useQuery } from "@tanstack/react-query"
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers"
import { formatDataAcsi } from "../../utils/U_SINPRUS02"
import { RenuevoContext } from "../../../01.dynasty/context"
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv"

interface I_useListAcceUsuaRnv {
    PRMT_KEYQ_LIST_ACCE: string;
    PRMT_CODI_PERF: number;
    PRMT_CODI_SIST: number; 
    PRMT_CODI_MODU: number;
    PRMT_CODI_SUBM: number;
}

export const useListAcceUsuaRnv = ( { PRMT_CODI_PERF, PRMT_CODI_SIST, PRMT_CODI_MODU, PRMT_CODI_SUBM, PRMT_KEYQ_LIST_ACCE }: I_useListAcceUsuaRnv ) => {
    const { notf_cx } = useContext(RenuevoContext)
    const { SINPRUS02_GET_LIST_ACCE_RNV } = SINPRUS02Serv()
    const [LIST_SIN_ACCE_RNV, setLIST_SIN_ACCE_RNV] = useState<I_DATA_MODU[]>([])

    const SINPRUS02_QUERY_GET_LIST_ACCE_RNV = useQuery({
        queryKey: [PRMT_KEYQ_LIST_ACCE, PRMT_CODI_PERF],
        queryFn: () => SINPRUS02_GET_LIST_ACCE_RNV({ PRMT_CODI_PERF, PRMT_CODI_SIST, PRMT_CODI_MODU, PRMT_CODI_SUBM }),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always",
    })    

    useEffect(() => {
        if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isError){
            // ResponseServerDataError("Error al Consumir el servicio", notf_cx)
            ResponseServerDataError(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.error, notf_cx)
        }

        if( SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isSuccess ){
            if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data){

                if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.estado === 1){
                    setLIST_SIN_ACCE_RNV([])
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data, notf_cx)
                }
                if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.modulos == null){
                        setLIST_SIN_ACCE_RNV([])
                    }else{
                        setLIST_SIN_ACCE_RNV(formatDataAcsi(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.modulos))
                    }
                }
            }
        }
    }, [SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data, SINPRUS02_QUERY_GET_LIST_ACCE_RNV.error])

    return {
        LIST_SIN_ACCE_RNV_isLoading: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isLoading,
        LIST_SIN_ACCE_RNV_isFetched: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isFetched,
        LIST_SIN_ACCE_RNV_isPending: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isPending,
        LIST_SIN_ACCE_RNV_isRefetchError: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isRefetchError,
        LIST_SIN_ACCE_RNV_isError: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isError,
        LIST_SIN_ACCE_RNV
    }
}
