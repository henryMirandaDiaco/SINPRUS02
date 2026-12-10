import { useContext, useEffect, useState } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";
import { SINPRUS02Serv } from "../../services/02.Gtwy/SINPRUS02Serv";
import { I_DATA_MODU, I_DataAcceSoli } from "../../interfaces/I_SINPRUS02";
import { useQuery } from "@tanstack/react-query";
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers";
import { formatDataAcsi } from "../../utils/U_SINPRUS02";

interface I_useListAcceSoliInfx {
    PRMT_KEYQ_LIST_SOLI_ACCE: string;
    PRMT_CODI_MODU: number;
    PRMT_CODI_SUBM: number;
    PRMT_CODI_SIST: number;
    PRMT_LIST_ACCE: I_DataAcceSoli[],
}

export const useListAcceSoliInfx = ( { PRMT_KEYQ_LIST_SOLI_ACCE, PRMT_LIST_ACCE, PRMT_CODI_SIST, PRMT_CODI_MODU, PRMT_CODI_SUBM }: I_useListAcceSoliInfx ) => {
    
    const { notf_cx } = useContext(RenuevoContext);
    const { StateSINPRUS02: { action } } = useContext(AppRnvContext)
    const { SINPRUS02_POST_LIST_ACCE_SOLI } = SINPRUS02Serv();
    const [ LIST_SIN_ACCE_SOLI_INFX, setLIST_SIN_ACCE_SOLI_INFX ] = useState<I_DATA_MODU[]>([])
    const [ CODI_PERF_SOLI_INFX, setCODI_PERF_SOLI_INFX] = useState<string>("")

    const SINPRUS02_QUERY_GET_LIST_ACCE_IFX = useQuery({
        queryKey: [PRMT_KEYQ_LIST_SOLI_ACCE, PRMT_CODI_SIST],
        queryFn: () => SINPRUS02_POST_LIST_ACCE_SOLI({ PRMT_LIST_ACCE, PRMT_CODI_MODU, PRMT_CODI_SUBM, PRMT_CODI_SIST }),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always",
        enabled: action === 'editSoli' || action === 'infoSoli' || action === "detaSoli"
    })

    useEffect(() => {
        if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isError){
            ResponseServerDataError(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.error, notf_cx)
        }
        if( SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isSuccess ){
            if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data){
                
                if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.estado === 1){
                    setLIST_SIN_ACCE_SOLI_INFX([])
                    setCODI_PERF_SOLI_INFX("")
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data, notf_cx)
                }
                if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.modulos == null){
                        setLIST_SIN_ACCE_SOLI_INFX([])
                        setCODI_PERF_SOLI_INFX("")
                    }else{
                        setCODI_PERF_SOLI_INFX(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.usuario)
                        setLIST_SIN_ACCE_SOLI_INFX(formatDataAcsi(SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data.data.modulos))
                    }
                }

            }
        }
    }, [SINPRUS02_QUERY_GET_LIST_ACCE_IFX.data, SINPRUS02_QUERY_GET_LIST_ACCE_IFX.error])
    
    return {
        LIST_SIN_ACCE_SOLI_INFX_isLoading: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isLoading,
        LIST_SIN_ACCE_SOLI_INFX_isFetched: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isFetched,
        LIST_SIN_ACCE_SOLI_INFX_isPending: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isPending,
        LIST_SIN_ACCE_SOLI_INFX_isRefetchError: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isRefetchError,
        LIST_SIN_ACCE_SOLI_INFX_isError: SINPRUS02_QUERY_GET_LIST_ACCE_IFX.isError,
        LIST_SIN_ACCE_SOLI_INFX,
        CODI_PERF_SOLI_INFX
    }
}
