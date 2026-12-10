import { useContext, useEffect, useState } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { I_DATA_MODU } from "../../interfaces/I_SINPRUS02";
import { useQuery } from "@tanstack/react-query";
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv";
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers";
import { formatDataAcsi } from "../../utils/U_SINPRUS02";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";

interface I_useListAcceSoliRnvo {
    PRMT_KEYQ_EDIT_LIST_ACCE: string;
    PRMT_NUME_SOLI: number;
}

export const useListAcceSoliRnvo = ( { PRMT_KEYQ_EDIT_LIST_ACCE, PRMT_NUME_SOLI }: I_useListAcceSoliRnvo ) => {

    const { notf_cx } = useContext(RenuevoContext);
    const { StateSINPRUS02: { action } } = useContext(AppRnvContext)
    const { SINPRUS02_GET_LIST_ACCE_SOLI } = SINPRUS02Serv();
    const [ LIST_SIN_ACCE_SOLI_RNVO, setLIST_SIN_ACCE_SOLI_RNVO ] = useState<I_DATA_MODU[]>([])
    const [ CODI_PERF_SOLI_RNVO, setCODI_PERF_SOLI_RNVO] = useState<string>("")

    const SINPRUS02_QUERY_GET_LIST_ACCE_RNV = useQuery({
        queryKey: [PRMT_KEYQ_EDIT_LIST_ACCE, PRMT_NUME_SOLI],
        queryFn: () => SINPRUS02_GET_LIST_ACCE_SOLI({ PRMT_NUME_SOLI }),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always",
        enabled: action === 'editSoli' || action === 'infoSoli' || action === "detaSoli"
    })

    useEffect(() => {
        if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isError){
            // ResponseServerDataError("Error al Consumir el servicio", notf_cx)
            ResponseServerDataError(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.error, notf_cx)
        }

        if( SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isSuccess ){
            if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data){

                if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.estado === 1){
                    setLIST_SIN_ACCE_SOLI_RNVO([])
                    setCODI_PERF_SOLI_RNVO("")
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data, notf_cx)
                }

                if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.modulos == null){
                        setLIST_SIN_ACCE_SOLI_RNVO([])
                        setCODI_PERF_SOLI_RNVO("")
                    }else{
                        setCODI_PERF_SOLI_RNVO(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.codigoPerfil)
                        setLIST_SIN_ACCE_SOLI_RNVO(formatDataAcsi(SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data.data.modulos))
                    }
                }
            }
        }
    }, [SINPRUS02_QUERY_GET_LIST_ACCE_RNV.data, SINPRUS02_QUERY_GET_LIST_ACCE_RNV.error])

    return {
        LIST_SIN_ACCE_SOLI_RNVO_isLoading: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isLoading,
        LIST_SIN_ACCE_SOLI_RNVO_isFetched: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isFetched,
        LIST_SIN_ACCE_SOLI_RNVO_isPending: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isPending,
        LIST_SIN_ACCE_SOLI_RNVO_isRefetchError: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isRefetchError,
        LIST_SIN_ACCE_SOLI_RNVO_isError: SINPRUS02_QUERY_GET_LIST_ACCE_RNV.isError,
        LIST_SIN_ACCE_SOLI_RNVO,
        CODI_PERF_SOLI_RNVO
    }
}
