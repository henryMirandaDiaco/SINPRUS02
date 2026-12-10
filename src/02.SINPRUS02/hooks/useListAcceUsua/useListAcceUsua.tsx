import { useContext, useEffect, useState } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { useQuery } from "@tanstack/react-query";
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers";
import { I_DATA_MODU, I_DATA_PERF } from "../../interfaces/I_SINPRUS02";
import { formatDataAcsi } from "../../utils/U_SINPRUS02";
import { SINPRUS02Serv } from "../../services/02.Gtwy/SINPRUS02Serv";
//import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";

interface I_useListAcceUsua {
    PRMT_KEYQ_LIST_ACCE: string;
    PRMT_USER: Omit<I_DATA_PERF, "id">;
    PRMT_CODI_SIST: number; 
    PRMT_CODI_MODU: number;
    PRMT_CODI_SUBM: number;
}

export const useListAcceUsua = ( { PRMT_USER, PRMT_CODI_SIST, PRMT_CODI_MODU, PRMT_CODI_SUBM, PRMT_KEYQ_LIST_ACCE }: I_useListAcceUsua ) => {

    const { notf_cx } = useContext(RenuevoContext);
    //const { StateSINPRUS02: { action, tipoSoli } } = useContext(AppRnvContext);

    const [ LIST_SIN_ACCE_IFX, setLIST_SIN_ACCE_IFX ] = useState<I_DATA_MODU[]>([])
    const { SINPRUS02_GET_LIST_ACCE_IFX } = SINPRUS02Serv()

    const SINPRUS02_QUERY_GET_LIST_ACCE_IFX = useQuery({
        queryKey: [PRMT_KEYQ_LIST_ACCE, PRMT_CODI_SIST, PRMT_USER.abreviacion],
        queryFn: () => SINPRUS02_GET_LIST_ACCE_IFX({ PRMT_USER: PRMT_USER.abreviacion, PRMT_CODI_SIST, PRMT_CODI_MODU, PRMT_CODI_SUBM }),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always",
        enabled: PRMT_USER.abreviacion !== "" && PRMT_USER.abreviacion !== null 
        //&& ( action === "creaSoli" && ( tipoSoli === "altaPerf" || tipoSoli === "modiPerf" ) )
    })

    useEffect(() => {
        if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isError){
            // ResponseServerDataError("Error al Consumir el servicio", notf_cx)
            ResponseServerDataError(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.error, notf_cx)
        }

        if( SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isSuccess ){
            if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data){
                if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.estado === 1){
                    setLIST_SIN_ACCE_IFX([])
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data, notf_cx)
                }
                if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.modulos == null){
                        setLIST_SIN_ACCE_IFX([])
                    }else{
                        setLIST_SIN_ACCE_IFX(formatDataAcsi(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.modulos))
                    }
                }
            }
        }
    }, [SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data, SINPRUS02_QUERY_GET_LIST_ACCE_IFX.error])

    return {
        LIST_SIN_ACCE_IFX_isLoading: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isLoading,
        LIST_SIN_ACCE_IFX_isFetched: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isFetched,
        LIST_SIN_ACCE_IFX_isPending: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isPending,
        LIST_SIN_ACCE_IFX_isRefetchError: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isRefetchError,
        LIST_SIN_ACCE_IFX_isError: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isError,
        LIST_SIN_ACCE_IFX
    }
}
