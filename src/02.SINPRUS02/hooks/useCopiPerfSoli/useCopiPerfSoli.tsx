import { useMutation } from "@tanstack/react-query";
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv";
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers";
import { AxiosError, AxiosResponse } from "axios";
import { useContext, useState } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";
import { getPerfSistRole } from "../../utils/U_SinSistRole";
import { formatDataAcce, formatSistAcce } from "../../utils/U_SINPRUS02";
import { I_AcceSistInte } from "../../interfaces/I_SINPRUS02";


export const useCopiPerfSoli = () => {    
    const { notf_cx } = useContext(RenuevoContext)
    const { SINPRUS02_GET_LIST_ACCE_PERF } = SINPRUS02Serv();
    const { EventSINPRUS02: { setDataSistEdit } } = useContext(AppRnvContext)

    const [ACCE_NTB_PERF_COPY, setACCE_NTB_PERF_COPY] = useState<I_AcceSistInte>({ codigoRol: null, modulos: [] })
    const [ACCE_SAI_PERF_COPY, setACCE_SAI_PERF_COPY] = useState<I_AcceSistInte>({ codigoRol: null, modulos: [] })
    const [ACCE_RNV_PERF_COPY, setACCE_RNV_PERF_COPY] = useState<I_AcceSistInte>({ codigoRol: null, modulos: [] })
    
    const SINPRUS02_MUTA_ACCE_PERF = useMutation( {
        mutationFn: SINPRUS02_GET_LIST_ACCE_PERF,
        onSuccess: ( data: AxiosResponse ) => {
            const { data: { estado } } = data;
            if(estado === 1){
                ResponseServerDataOk( data, notf_cx );
            }
            if(estado === 0){
                setDataSistEdit(getPerfSistRole( formatSistAcce(data.data.sistemasDominio) ), 1);
                setDataSistEdit(getPerfSistRole( formatSistAcce(data.data.sistemasIntegrados) ), 2);
                setDataSistEdit(getPerfSistRole( formatSistAcce(data.data.sistemasExternos) ), 3);
                setDataSistEdit(getPerfSistRole( formatSistAcce(data.data.sistemasRed) ), 4);

                if(data.data.sistemaNetbank === null){
                    setACCE_NTB_PERF_COPY({ codigoRol: null, modulos: [] })
                }else{
                    setACCE_NTB_PERF_COPY({codigoRol: data.data.sistemaNetbank.codigoRol, modulos: formatDataAcce(data.data.sistemaNetbank.modulos)  })
                }
                if(data.data.sistemaSai === null){
                    setACCE_SAI_PERF_COPY({ codigoRol: null, modulos: [] })
                }else{
                    setACCE_SAI_PERF_COPY({codigoRol: data.data.sistemaSai.codigoRol, modulos: formatDataAcce(data.data.sistemaSai.modulos)})    
                }
                if(data.data.sistemaRenuevo === null){
                    setACCE_RNV_PERF_COPY({ codigoRol: null, modulos: [] })
                }else{
                    setACCE_RNV_PERF_COPY({codigoRol: data.data.sistemaRenuevo.codigoRol, modulos: formatDataAcce(data.data.sistemaRenuevo.modulos) })    
                } 
            }   
        },
        onError: ( error: AxiosError ) => {
            ResponseServerDataError(error, notf_cx);
        }
    });

    const onCopyAccePerf = ( PRMT_CODI_PERF_COPY: number ) => {
        SINPRUS02_MUTA_ACCE_PERF.mutate( { PRMT_CODI_MODU: 0, PRMT_CODI_SUBM: 0, PRTM_CODI_PERF: PRMT_CODI_PERF_COPY  } )
    };

    return {
        SINPRUS02_ACCE_NTB_PERF_COPY: ACCE_NTB_PERF_COPY,
        SINPRUS02_ACCE_SAI_PERF_COPY: ACCE_SAI_PERF_COPY,
        SINPRUS02_ACCE_RNV_PERF_COPY: ACCE_RNV_PERF_COPY,
        SINPRUS02_ON_COPY_ACCE: onCopyAccePerf,
        SINPRUS02_MUTA_ACCE_PERF_isPending: SINPRUS02_MUTA_ACCE_PERF.isPending
    };
}
