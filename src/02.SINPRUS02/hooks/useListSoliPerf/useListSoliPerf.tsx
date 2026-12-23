import { useQuery } from '@tanstack/react-query';
import { Form } from 'antd';
import { useContext, useEffect, useState } from 'react'
import { RenuevoContext } from '../../../01.dynasty/context';
import { ResponseServerDataError, ResponseServerDataOk } from '../../../01.dynasty/helpers';
import dayjs from 'dayjs';
import { I_DATA_CARG, I_FILT_SOPE_LIST, I_FORM_SOPE_FILT, I_Pagi_Busq } from '../../interfaces/I_SINPRUS02';
import { SINPRUS02Serv } from '../../services/03.Gtwy/SINPRUS02Serv';

export const useListSoliPerf = () => {
    const { session, notf_cx } = useContext(RenuevoContext);
    const { SINPRUS02_GET_SOPE_LIST } = SINPRUS02Serv();

    const [ FORM_SOPE_FILT ] = Form.useForm();
    const [FILT_SOPE_LIST, setFILT_SOPE_LIST] = useState<I_FILT_SOPE_LIST>( { PRMT_CODI_AGEN: parseInt(session.CodigoClienteCore), PRMT_CODI_ESTA: 0, PRMT_NUME_SOLI: 0, PRMT_FECH_INIC: '', PRMT_FECH_FINA: '', PRMT_CODI_PERF: parseInt(session.CodigoPerfilCore) } )
    
    const [SOPE_SIN_LIST, setSOPE_SIN_LIST] = useState<I_DATA_CARG[]>([]);
    const [SOLI_PERF_EJEC, setSOLI_PERF_EJEC] = useState<number>(0)
    const [SOLI_PERF_SOLI, setSOLI_PERF_SOLI] = useState<number>(0)
    const [REGLA_COMI_AUTO, setREGLA_COMI_AUTO] = useState<number>(0)

    const SINPRUS02_QUERY_GET_SOPE_LIST = useQuery({
        queryKey: [ "SINPRUS02_QUERY_GET_SOPE_LIST", FILT_SOPE_LIST ],
        queryFn: () => SINPRUS02_GET_SOPE_LIST( { ...FILT_SOPE_LIST } ),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always",
    })

    const onSopeListFilt = ( formData: I_FORM_SOPE_FILT ) => {
        const { FS_ESTA_SOLI, FI_NUME_SOLI, FD_RANG_SOLI } = formData
        console.log({formData});
        
        if(FD_RANG_SOLI !== null && FD_RANG_SOLI !== undefined){
            const [ PRMT_FECH_INIC, PRMT_FECH_FINA ] = FD_RANG_SOLI.map( data => dayjs(data).format("YYYY-MM-DD") )
            setFILT_SOPE_LIST({ ...FILT_SOPE_LIST, PRMT_CODI_ESTA: FS_ESTA_SOLI??0, PRMT_NUME_SOLI: FI_NUME_SOLI ? FI_NUME_SOLI : 0 , PRMT_FECH_INIC, PRMT_FECH_FINA });
        }else{
            setFILT_SOPE_LIST({ ...FILT_SOPE_LIST, PRMT_CODI_ESTA: FS_ESTA_SOLI??0, PRMT_NUME_SOLI: FI_NUME_SOLI ? FI_NUME_SOLI : 0, PRMT_FECH_INIC:'', PRMT_FECH_FINA:'' });
        }
    }

    const onSopeListReset = () => {
        setFILT_SOPE_LIST((prev) => ({
            ...prev,
            PRMT_CODI_ESTA: 0,
            PRMT_NUME_SOLI: 0,
            PRMT_FECH_INIC: '',
            PRMT_FECH_FINA: ''
        }));
        FORM_SOPE_FILT.setFieldsValue({
        FS_ESTA_SOLI: 0, // 👈 Si item.conCampConcCorrConc es string, usa "0"
        FI_NUME_SOLI: undefined,
        FD_RANG_SOLI: null,
    });
    };

    useEffect(() => {
        
        if(SINPRUS02_QUERY_GET_SOPE_LIST.isError){
            ResponseServerDataError(SINPRUS02_QUERY_GET_SOPE_LIST.error, notf_cx)
        }
        if( SINPRUS02_QUERY_GET_SOPE_LIST.isSuccess ){
            if(SINPRUS02_QUERY_GET_SOPE_LIST.data){

                if(SINPRUS02_QUERY_GET_SOPE_LIST.data.data.estado === 1){
                    setSOPE_SIN_LIST([])
                    setSOLI_PERF_EJEC(0)
                    setSOLI_PERF_SOLI(0)
                    setREGLA_COMI_AUTO(0)
                    ResponseServerDataOk(SINPRUS02_QUERY_GET_SOPE_LIST.data, notf_cx)
                    return;
                }
                if(SINPRUS02_QUERY_GET_SOPE_LIST.data.data.estado === 0){
                    if(SINPRUS02_QUERY_GET_SOPE_LIST.data.data.solicitudes == null){
                        setSOPE_SIN_LIST([])
                        setSOLI_PERF_EJEC(0)
                        setSOLI_PERF_SOLI(0)
                        setREGLA_COMI_AUTO(0)
                    }else{
                        setSOPE_SIN_LIST(SINPRUS02_QUERY_GET_SOPE_LIST.data.data.solicitudes)                        
                        setSOLI_PERF_EJEC(SINPRUS02_QUERY_GET_SOPE_LIST.data.data.ejecutor)
                        setSOLI_PERF_SOLI(SINPRUS02_QUERY_GET_SOPE_LIST.data.data.solicitante)  
                        setREGLA_COMI_AUTO(SINPRUS02_QUERY_GET_SOPE_LIST.data.data.reglaMaestraAuto)
                    }
                }
            }
        }
    }, [ SINPRUS02_QUERY_GET_SOPE_LIST.data, SINPRUS02_QUERY_GET_SOPE_LIST.error ])
    

    return {
        FILT_SOPE_FORM: onSopeListFilt,
        FILT_SOPE_RESET: onSopeListReset,
        FORM_SOPE_FILT,
        FILT_SOPE_LIST,
        SOPE_SIN_LIST_isLoading: SINPRUS02_QUERY_GET_SOPE_LIST.isLoading,
        SOPE_SIN_LIST_isFetched: SINPRUS02_QUERY_GET_SOPE_LIST.isFetched,
        SOPE_SIN_LIST_isPending: SINPRUS02_QUERY_GET_SOPE_LIST.isPending,
        SOPE_SIN_LIST_isRefetchError: SINPRUS02_QUERY_GET_SOPE_LIST.isRefetchError,
        SOPE_SIN_LIST_isError: SINPRUS02_QUERY_GET_SOPE_LIST.isError,
        SOPE_SIN_LIST,
        SOLI_PERF_EJEC,
        SOLI_PERF_SOLI,
        REGLA_COMI_AUTO
    }
}
