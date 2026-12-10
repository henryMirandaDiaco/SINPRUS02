import { useContext, useEffect, useState } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv";
import { useQuery } from "@tanstack/react-query";
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers";
import { I_AcceSistInte, I_SistAcce } from "../../interfaces/I_SINPRUS02";
import { formatDataAcce, formatSistAcce } from "../../utils/U_SINPRUS02";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";

interface I_useListPerfAcce {
    PRMT_CODI_MODU: number;
    PRMT_CODI_SUBM: number;
    PRTM_CODI_PERF: number;
    // PRMT_TIPO_SOLI: number;
    PRMT_KEYQ_LIST_ACCE_PERF: string;
}

export const useListPerfAcce = ( { PRMT_KEYQ_LIST_ACCE_PERF, PRMT_CODI_MODU, PRMT_CODI_SUBM, PRTM_CODI_PERF }: I_useListPerfAcce ) => {
    
    const { notf_cx } = useContext(RenuevoContext)
    const { StateSINPRUS02: { action, tipoSoli } } = useContext(AppRnvContext)
    const { SINPRUS02_GET_LIST_ACCE_PERF } = SINPRUS02Serv();

    const [SIST_DOMI_PERF, setSIST_DOMI_PERF] = useState<I_SistAcce[]>([])
    const [SIST_INTE_PERF, setSIST_INTE_PERF] = useState<I_SistAcce[]>([])
    const [SIST_EXTE_PERF, setSIST_EXTE_PERF] = useState<I_SistAcce[]>([])
    const [SIST_REDE_PERF, setSIST_REDE_PERF] = useState<I_SistAcce[]>([])

    const [ACCE_RNV_PERF, setACCE_RNV_PERF] = useState<I_AcceSistInte>({ codigoRol: null, modulos: [] })
    const [ACCE_NTB_PERF, setACCE_NTB_PERF] = useState<I_AcceSistInte>({ codigoRol: null, modulos: [] })
    const [ACCE_SAI_PERF, setACCE_SAI_PERF] = useState<I_AcceSistInte>({ codigoRol: null, modulos: [] })

    const SINPRUS02_QUERY_GET_LIST_ACCE_PERF = useQuery({
        queryKey: [PRMT_KEYQ_LIST_ACCE_PERF, PRMT_CODI_MODU, PRMT_CODI_SUBM, PRTM_CODI_PERF],
        queryFn: () => SINPRUS02_GET_LIST_ACCE_PERF({ PRMT_CODI_MODU, PRMT_CODI_SUBM, PRTM_CODI_PERF }),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always",
        enabled: (action === "creaSoli" && tipoSoli === "modiPerf") || (action === "creaSoli" && tipoSoli === "bajaPerf") || (action === "perfDeta" && tipoSoli === "view") 
    })    

    useEffect(() => {
        if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.isError){
            ResponseServerDataError(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.error, notf_cx)
            // ResponseServerDataError("Error al Consumir el servicio", notf_cx)
        }

        if( SINPRUS02_QUERY_GET_LIST_ACCE_PERF.isSuccess ){
            if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data){
                if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.estado === 1){
                    setSIST_DOMI_PERF( [] )
                    setSIST_INTE_PERF( [] )
                    setSIST_EXTE_PERF( [] )
                    setSIST_REDE_PERF( [] )
                    setACCE_RNV_PERF( { codigoRol: null, modulos: [] } )
                    setACCE_NTB_PERF( { codigoRol: null, modulos: [] } )
                    setACCE_SAI_PERF( { codigoRol: null, modulos: [] } )
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data, notf_cx)
                }

                if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data == null){
                        setSIST_DOMI_PERF( [] )
                        setSIST_INTE_PERF( [] )
                        setSIST_EXTE_PERF( [] )
                        setSIST_REDE_PERF( [] )
                        setACCE_RNV_PERF( { codigoRol: null, modulos: [] } )
                        setACCE_NTB_PERF( { codigoRol: null, modulos: [] } )
                        setACCE_SAI_PERF( { codigoRol: null, modulos: [] } )
                    }else{
    
                        if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemasDominio === null){
                            setSIST_DOMI_PERF([])
                        }else{
                            setSIST_DOMI_PERF(formatSistAcce(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemasDominio))
                        }
                        if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemasIntegrados === null){
                            setSIST_INTE_PERF([])
                        }else{
                            setSIST_INTE_PERF(formatSistAcce(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemasIntegrados))
                        }
                        if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemasExternos === null){
                            setSIST_EXTE_PERF([])
                        }else{
                            setSIST_EXTE_PERF(formatSistAcce(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemasExternos))
                        }
                        if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemasRed === null){
                            setSIST_REDE_PERF([])
                        }else{
                            setSIST_REDE_PERF(formatSistAcce(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemasRed))
                        }
    
    
                        if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaNetbank === null){
                            setACCE_NTB_PERF({ codigoRol: null, modulos: [] })
                        }else{
                            setACCE_NTB_PERF({codigoRol: SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaNetbank.codigoRol, modulos: formatDataAcce(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaNetbank.modulos)  })
                        }
    
                        if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaSai === null){
                            setACCE_SAI_PERF({ codigoRol: null, modulos: [] })
                        }else{
                            setACCE_SAI_PERF({codigoRol: SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaSai.codigoRol, modulos: formatDataAcce(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaSai.modulos)})    
                        }
                        if(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaRenuevo === null){
                            setACCE_RNV_PERF({ codigoRol: null, modulos: [] })
                        }else{
                            setACCE_RNV_PERF({codigoRol: SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaRenuevo.codigoRol, modulos: formatDataAcce(SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data.data.sistemaRenuevo.modulos) })    
                        }            
                    }
                }
            }
        }
    }, [SINPRUS02_QUERY_GET_LIST_ACCE_PERF.data, SINPRUS02_QUERY_GET_LIST_ACCE_PERF.error])


    return {
        LIST_ACCE_PERF_isLoading: SINPRUS02_QUERY_GET_LIST_ACCE_PERF.isLoading,
        LIST_ACCE_PERF_isFetched: SINPRUS02_QUERY_GET_LIST_ACCE_PERF.isFetched,
        LIST_ACCE_PERF_isPending: SINPRUS02_QUERY_GET_LIST_ACCE_PERF.isPending,
        LIST_ACCE_PERF_isRefetchError: SINPRUS02_QUERY_GET_LIST_ACCE_PERF.isRefetchError,
        LIST_ACCE_PERF_isError: SINPRUS02_QUERY_GET_LIST_ACCE_PERF.isError,
        SIST_DOMI_PERF,
        SIST_INTE_PERF,
        SIST_EXTE_PERF,
        SIST_REDE_PERF,
        ACCE_RNV_PERF,
        ACCE_NTB_PERF,
        ACCE_SAI_PERF
    }
}
