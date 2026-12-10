import { useContext, useEffect, useRef, useState } from "react"
import { I_DATA_PERF } from "../../interfaces/I_SINPRUS02"
import { useMutation, useQuery } from "@tanstack/react-query"
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers"
import { RenuevoContext } from "../../../01.dynasty/context";
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv";
import { RnvModalConfirm, RnvToast } from "../../../01.dynasty/components/UI/atoms";
import Icon from "@mdi/react";
import { mdiListBoxOutline } from "@mdi/js";
import { AxiosError, AxiosResponse } from "axios";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";

interface I_useListPerfSist {
    PRMT_TIPO_SIST: number;
    PRMT_KEYQ_LIST_PERF: string;
}

export const useListPerfSist = ( { PRMT_TIPO_SIST, PRMT_KEYQ_LIST_PERF }: I_useListPerfSist ) => {

    const { notf_cx, modl_cx } = useContext(RenuevoContext)
    const { StateSINPRUS02: { PerfCopy }, EventSINPRUS02: { setPerfAddi } } = useContext(AppRnvContext)
    const { SINPRUS02_GET_PERF_LIST, SINPRUS02_GET_VERI_USER } = SINPRUS02Serv() 
    const formRef02 = useRef<any>();

    const SINPRUS02_QUERY_GET_LIST_PERF = useQuery({
        queryKey: [PRMT_KEYQ_LIST_PERF, PRMT_TIPO_SIST],
        queryFn: () => SINPRUS02_GET_PERF_LIST({ PRMT_CODI_SIST: PRMT_TIPO_SIST }),
        refetchOnWindowFocus: false,
        refetchOnMount: false,
        refetchOnReconnect: "always",
        enabled: !PerfCopy
    })

    const SINPRUS02_MUTA_VERI_ROLE = useMutation({
        mutationFn: SINPRUS02_GET_VERI_USER,
        onSuccess: ( data: AxiosResponse ) => {
            const { data: { estado } } = data;
            if(estado === 1){
                ResponseServerDataOk( data, notf_cx );
            }
            if(estado === 0){
                ResponseServerDataOk( data, notf_cx, 3 )
            }
        },
        onError: ( error: AxiosError ) => {
            ResponseServerDataError(error, notf_cx);
        }
    })

    /*****************states */
    const [LIST_SIN_PERF_SIST, setLIST_SIN_PERF_SIST] = useState<I_DATA_PERF[]>([])
    const [ROLE_DEFA, setROLE_DEFA] = useState<Omit<I_DATA_PERF, 'id'>>({ abreviacion: "", nombre: "", perfilExistente: 0 })
    const [STATE_NEW_ROLE, setSTATE_NEW_ROLE] = useState<boolean>(false)
    //const [NEW_ROLE_ADDI, setNEW_ROLE_ADDI] = useState<boolean>(false)
    //const [STATE_NULL_ROLE, setSTATE_NULL_ROLE] = useState<boolean>(false)
    const [STAT_CHANGE_COPY_PERF, setSTAT_CHANGE_COPY_PERF] = useState<boolean>(false)
    const [CODI_PERF_DEFAULT, setCODI_PERF_DEFAULT] = useState<number>(0)

    /*****************methodos */
    const onChange_STATE_NEW_ROLE = ( state: boolean ) => setSTATE_NEW_ROLE(state)

    const onRegiRoleAcce = async () => {
        try {
            await formRef02.current?.validateFields()

            //console.log(formRef02.current?.getFieldValue('PRMT_ABRE_ROLE'));
            
            
            const mutationResponse = await SINPRUS02_MUTA_VERI_ROLE.mutateAsync({
              PRMT_USER_ABRE: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE')
            });

            if (mutationResponse?.data) {
                if (mutationResponse.data.estado === 0) {
                    setLIST_SIN_PERF_SIST(prev => [
                        ...prev,
                        { id: prev.length + 1, abreviacion: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE'), nombre: formRef02.current?.getFieldValue('PRMT_NOMB_ROLE'), perfilExistente: 0 }
                    ]);
                    setROLE_DEFA({ abreviacion: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE'), nombre: formRef02.current?.getFieldValue('PRMT_NOMB_ROLE'), perfilExistente: 0 })
                    setSTATE_NEW_ROLE(false)
                    setPerfAddi(true, PRMT_TIPO_SIST)
                    formRef02.current.resetFields();
                }
            }
        } catch (error) {        
            RnvToast({
                rnv_notificationResponse: notf_cx,
                rnv_classType: "rnv_ntf_warn",
                rnv_notificacionPosition: "bottomRight",
                rnv_notificationIcon: <Icon path={mdiListBoxOutline} size={0.8} />,
                rnv_notificationTitle: "¡ ADVERTENCIA !",
                rnv_notificationMessage: "POR FAVOR REVISE LOS CAMPOS DEL FORMULARIO.",
                rnv_notificationTime: 2
            });
        }
    }

    const onRegiCopyRole = async () => {
        try {
            await formRef02.current?.validateFields()

            const mutationResponse = await SINPRUS02_MUTA_VERI_ROLE.mutateAsync({
              PRMT_USER_ABRE: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE')
            });

            if (mutationResponse?.data) {
                if (mutationResponse.data.estado === 0) {
                    setLIST_SIN_PERF_SIST(prev => [
                        ...prev,
                        { id: prev.length + 1, abreviacion: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE'), nombre: formRef02.current?.getFieldValue('PRMT_NOMB_ROLE'), perfilExistente: 0 }
                    ]);
                    //setDATA_COPY_ROLE({ id: 99999, abreviacion: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE'), nombre: formRef02.current?.getFieldValue('PRMT_NOMB_ROLE'), perfilExistente: 0 })
                    //setModalRoleCopy(false)
                    formRef02.current.resetFields();
                }
            }
        } catch (error) {        
            RnvToast({
                rnv_notificationResponse: notf_cx,
                rnv_classType: "rnv_ntf_warn",
                rnv_notificacionPosition: "bottomRight",
                rnv_notificationIcon: <Icon path={mdiListBoxOutline} size={0.8} />,
                rnv_notificationTitle: "¡ ADVERTENCIA !",
                rnv_notificationMessage: "POR FAVOR REVISE LOS CAMPOS DEL FORMULARIO.",
                rnv_notificationTime: 2
            });
        }
    }

    const onEditRoleAcce = async ( record: I_DATA_PERF | undefined ) => {
        try {
            if(record){
                await formRef02.current?.validateFields();
                const mutationResponse = await SINPRUS02_MUTA_VERI_ROLE.mutateAsync({
                    PRMT_USER_ABRE: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE')
                });
                if (mutationResponse?.data) {
                    if (mutationResponse.data.estado !== 1) {
                        //const it = formRef02.current?.getFieldsValue();
                        //{ id: prev.length + 1, abreviacion: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE'), nombre: formRef02.current?.getFieldValue('PRMT_NOMB_ROLE'), perfilExistente: 0 }
                        setLIST_SIN_PERF_SIST( prev => {
                            const dataSourceOriginal = [...prev]
                            const dataInfo = dataSourceOriginal.findIndex( it => it.abreviacion === record.abreviacion )
                            dataSourceOriginal[dataInfo] = { ...dataSourceOriginal[dataInfo], abreviacion: formRef02.current?.getFieldValue('PRMT_ABRE_ROLE') ,nombre: formRef02.current?.getFieldValue('PRMT_NOMB_ROLE') }
                            return dataSourceOriginal
                        } )
                        
                        // setPERF_DEFAULT(record.abreviacion)
                        // setCODI_PERF_DEFAULT( record.id )
                        // setPERF_EXIS(0)
                        // onChangeStatePerf(false)
                        // setstateRoleNew(true);
                        formRef02.current.resetFields();
                    }
                }
            }
        } catch (error) {
            RnvToast({
                rnv_notificationResponse: notf_cx,
                rnv_classType: "rnv_ntf_warn",
                rnv_notificacionPosition: "bottomRight",
                rnv_notificationIcon: <Icon path={mdiListBoxOutline} size={0.8} />,
                rnv_notificationTitle: "¡ ADVERTENCIA !",
                rnv_notificationMessage: "POR FAVOR REVISE LOS CAMPOS DEL FORMULARIO.",
                rnv_notificationTime: 2
            });
        }
    }

    const onDeleRoleAcce = ( record: I_DATA_PERF | undefined ) => {
        if(record){
            RnvModalConfirm({
                rnvContext: modl_cx,
                typeStyle: "rnv_confirm_twb",
                typeConfirm: "rnv_err",
                rnv_title: '!BAJA DE SOLICITUD!',
                rnv_content: `¿ESTA SEGURO DE DAR DE BAJA AL ROL ${ record.nombre } ?`,
                rnv_onConfirm: () => {
                    setLIST_SIN_PERF_SIST( prev => prev.filter( it => it.abreviacion !== record.abreviacion ));
                    setROLE_DEFA({
                        abreviacion: LIST_SIN_PERF_SIST[0].abreviacion,
                        nombre: LIST_SIN_PERF_SIST[0].nombre,
                        perfilExistente: LIST_SIN_PERF_SIST[0].perfilExistente
                    })
                    setPerfAddi(false, PRMT_TIPO_SIST)
                    setSTATE_NEW_ROLE(false)
                },
            })
        }
    }
    
    useEffect(() => {
        if(SINPRUS02_QUERY_GET_LIST_PERF.isError){
            // ResponseServerDataError("Error al Consumir el servicio", notf_cx)
            ResponseServerDataError(SINPRUS02_QUERY_GET_LIST_PERF.error, notf_cx)
        }
        if( SINPRUS02_QUERY_GET_LIST_PERF.isSuccess ){
            if(SINPRUS02_QUERY_GET_LIST_PERF.data){
                if(SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles == null){
                    setLIST_SIN_PERF_SIST([])
                }else{
                    setLIST_SIN_PERF_SIST(SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles)
                    console.log(SINPRUS02_QUERY_GET_LIST_PERF.data.data);
                    console.log(SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles[0]?.abreviacion);
                    console.log(SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles.length);
                    if(SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles.length){
                        console.log("LISTA EN CERO");
                        
                    }
                    setROLE_DEFA( { 
                        abreviacion: SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles[0]?.abreviacion,
                        nombre: SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles[0]?.nombre,
                        perfilExistente: SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles[0]?.perfilExistente
                    })
                    setCODI_PERF_DEFAULT(SINPRUS02_QUERY_GET_LIST_PERF.data.data.perfiles[0]?.id)
                }
            }
        }
    }, [SINPRUS02_QUERY_GET_LIST_PERF.data, SINPRUS02_QUERY_GET_LIST_PERF.error])

    return {
        SIN_PERF_SIST_FORM_REFE: formRef02,
        VERI_SIN_MUTA_ROLE_isPending: SINPRUS02_MUTA_VERI_ROLE.isPending,
        LIST_SIN_PERF_SIST_isLoading: SINPRUS02_QUERY_GET_LIST_PERF.isLoading,
        LIST_SIN_PERF_SIST_isFetched: SINPRUS02_QUERY_GET_LIST_PERF.isFetched,
        LIST_SIN_PERF_SIST_isPending: SINPRUS02_QUERY_GET_LIST_PERF.isPending,
        LIST_SIN_PERF_SIST_isRefetchError: SINPRUS02_QUERY_GET_LIST_PERF.isRefetchError,
        LIST_SIN_PERF_SIST_isError: SINPRUS02_QUERY_GET_LIST_PERF.isError,
        SIN_PERF_SIST_ROLE_DEFA: ROLE_DEFA,
        LIST_SIN_PERF_SIST,
        CODI_PERF_DEFAULT,
        onChange_CODI_PERF_DEFA: setCODI_PERF_DEFAULT,
        STAT_SIN_PERF_NEW_ROLE: STATE_NEW_ROLE,
        onChange_STATE_NEW_ROLE,    
        onChange_OBJEC_NEW_ROLE: setROLE_DEFA,
        STAT_SIN_CHAN_COPY_PERF: STAT_CHANGE_COPY_PERF,
        onChange_STAT_CHAN_COPY: setSTAT_CHANGE_COPY_PERF,

        onRegiRoleAcce,
        onRegiCopyRole,
        onEditRoleAcce,
        onDeleRoleAcce,
    }
}
