import { useContext, useEffect, useState } from "react"
import { I_DATA_SIST } from "../../interfaces/I_SINPRUS02"
import { useQuery } from "@tanstack/react-query"
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers"
import { RenuevoContext } from "../../../01.dynasty/context"
import { formatDataRosi } from "../../utils/U_SINPRUS02"
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv"

interface I_useListRoleSist {
    PRMT_KEYQ_SIRO: string;
    PRMT_CODI_SIST?: number; 
    PRMT_CODI_ROLE?: string;
    PRMT_TIPO_SIST: number;
}

export const useListRoleSist = ( { PRMT_KEYQ_SIRO, PRMT_CODI_SIST, PRMT_CODI_ROLE, PRMT_TIPO_SIST }: I_useListRoleSist ) => {
    const { notf_cx } = useContext(RenuevoContext);
    const [LIST_SIRO_SIN, setLIST_SIRO_SIN] = useState<I_DATA_SIST[]>([])
    const { SINPRUS02_GET_SIRO_LIST } = SINPRUS02Serv();

    const SINPRUS02_QUERY_GET_SIRO_LIST = useQuery({
        queryKey: [PRMT_KEYQ_SIRO, PRMT_CODI_SIST, PRMT_TIPO_SIST, PRMT_CODI_ROLE ],
        queryFn: () => SINPRUS02_GET_SIRO_LIST({ PRMT_CODI_SIST, PRMT_CODI_ROLE, PRMT_TIPO_SIST }),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always"
    })

    useEffect(() => {
        if(SINPRUS02_QUERY_GET_SIRO_LIST.isError){
            // ResponseServerDataError("Error al Consumir el servicio", notf_cx)
            ResponseServerDataError(SINPRUS02_QUERY_GET_SIRO_LIST.error, notf_cx)
        }
        if( SINPRUS02_QUERY_GET_SIRO_LIST.isSuccess ){
            if(SINPRUS02_QUERY_GET_SIRO_LIST.data){
                if(SINPRUS02_QUERY_GET_SIRO_LIST.data.data.estado === 1){
                    setLIST_SIRO_SIN([])
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_SIRO_LIST.data, notf_cx)
                }
                if(SINPRUS02_QUERY_GET_SIRO_LIST.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_SIRO_LIST.data.data.sistemas == null){
                        setLIST_SIRO_SIN([])
                    }else{
                        const formatDataSist = formatDataRosi(SINPRUS02_QUERY_GET_SIRO_LIST.data.data.sistemas, PRMT_TIPO_SIST )
                        setLIST_SIRO_SIN(formatDataSist)
                    }
                }
            }
        }
    }, [SINPRUS02_QUERY_GET_SIRO_LIST.data, SINPRUS02_QUERY_GET_SIRO_LIST.error])

    return {
        LIST_SIRO_SIN_isLoading: SINPRUS02_QUERY_GET_SIRO_LIST.isLoading,
        LIST_SIRO_SIN_isFetched: SINPRUS02_QUERY_GET_SIRO_LIST.isFetched,
        LIST_SIRO_SIN_isPending: SINPRUS02_QUERY_GET_SIRO_LIST.isPending,
        LIST_SIRO_SIN_isRefetchError: SINPRUS02_QUERY_GET_SIRO_LIST.isRefetchError,
        LIST_SIRO_SIN_isError: SINPRUS02_QUERY_GET_SIRO_LIST.isError,
        LIST_SIRO_SIN
    }
}
