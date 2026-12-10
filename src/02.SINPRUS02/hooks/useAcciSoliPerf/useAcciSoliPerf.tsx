import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import { ResponseServerDataError, ResponseServerDataOk } from "../../../01.dynasty/helpers";
import { useContext, useRef } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";
import { RnvModalConfirm, RnvToast } from "../../../01.dynasty/components/UI/atoms";
import { mdiListBoxOutline } from "@mdi/js";
import { SINPRUS02Serv } from "../../services/03.Gtwy/SINPRUS02Serv";
import { getDataPostSist } from "../../utils/U_SinSistRole";
import { getDataPostAcce } from "../../utils/U_SinAcceSist";
import { I_DATA_PERF_APRO, I_DATA_SOLI_PERF, I_FormSoliPerf, I_PostDataAcce, I_PostSoliPerf } from "../../interfaces/I_SINPRUS02";
import { I_AUTO_PARAM } from "../../../01.dynasty/interfaces";
import { useRegiAuto } from "../../../01.dynasty/hooks/03.Gtwy/98/03/useRegiAuto";
import Icon from "@mdi/react";
export const useAcciSoliPerf = () => {
    const queryClient = useQueryClient();
    const { session, notf_cx, modl_cx } = useContext(RenuevoContext)    
    const { isPendingRegiSoliAuto, onRegiSoliAuto } = useRegiAuto();
    const { StateSINPRUS02: { action, tipoSoliPerf, dataMaesPerf, dataSoliPerf, dataSelePerf, perf, tipoSoli, SistDomi, SistInte, SistExte, SistRede, accesNtb, accesSai, accesRnv }, EventSINPRUS02: { onNavigateView, onSetterState } } = useContext(AppRnvContext)
    const { SINPRUS02_POST_SOLI_PERF } = SINPRUS02Serv();
    
    const formRef01 = useRef<any>();

    const SINPRUS02_MUTA_SOLI_PERF = useMutation({
        mutationFn: SINPRUS02_POST_SOLI_PERF,
        onSuccess: ( data: AxiosResponse ) => {
            const { data: { estado } } = data;
            if(estado === 1){
                ResponseServerDataOk( data, notf_cx );
            }
            if(estado === 0){
                ResponseServerDataOk( data, notf_cx, 3 )
                onNavigateView(0, 'listSoli', 'view')
                onSetterState();
            }
            queryClient.removeQueries();
        },
        onError: ( error: AxiosError ) => {
            ResponseServerDataError(error, notf_cx);
        }
    })

    const onRegiSoliPerf = () => {
        formRef01.current?.validateFields().then( (it: I_FormSoliPerf) => {
            //sinSosiRegiRegiExis: 1 si ya esta en base si no 0 si creo uno nuevo EN LOS ACCESOS.
            const { PRMT_CODI_PROP, PRMT_NOMB_SOPE, PRMT_DETA_SOPE } = it
            const postSistDomi = getDataPostSist( SistDomi.dataBckp, SistDomi.keysSele, 1, session.UsuarioNBCore )
            const postSistInte = getDataPostSist( SistInte.dataBckp, SistInte.keysSele, 1, session.UsuarioNBCore )
            const postSistExte = getDataPostSist( SistExte.dataBckp, SistExte.keysSele, 1, session.UsuarioNBCore )
            const postSistRede = getDataPostSist( SistRede.dataBckp, SistRede.keysSele, 1, session.UsuarioNBCore )
            let dataSistPost = [ ...postSistDomi, ...postSistInte, ...postSistExte, ...postSistRede ]
            
            if( accesNtb.keysSele.length > 0 ){
                dataSistPost.push( { sinSosiRegiCodiSist: 3, sinSosiRegiCodiRole: accesNtb.perf, sinSosiRegiRegiExis: accesNtb.existent, sinSosiRegiUsuaNetb: session.UsuarioNBCore } )
            }
            if( accesSai.keysSele.length > 0 ){
                dataSistPost.push( { sinSosiRegiCodiSist: 4, sinSosiRegiCodiRole: accesSai.perf, sinSosiRegiRegiExis: accesSai.existent, sinSosiRegiUsuaNetb: session.UsuarioNBCore } )
            }
            if( accesRnv.keysSele.length > 0 ){
                dataSistPost.push( { sinSosiRegiCodiSist: 17, sinSosiRegiCodiRole: accesRnv.perf, sinSosiRegiRegiExis: accesRnv.existent, sinSosiRegiUsuaNetb: session.UsuarioNBCore } )
            }
            
            const postAcceNtb = getDataPostAcce( accesNtb.dataBckp, accesNtb.keysSele, 3 , accesNtb.perf, PRMT_NOMB_SOPE );
            const postAcceSai = getDataPostAcce( accesSai.dataBckp, accesSai.keysSele, 4 , accesSai.perf, PRMT_NOMB_SOPE );
            const postAcceRnv = getDataPostAcce( accesRnv.dataBckp, accesRnv.keysSele, 17, accesRnv.perf, PRMT_NOMB_SOPE );

            let dataAccePost = [ ...postAcceNtb, ...postAcceSai, ...postAcceRnv ]

            if(dataMaesPerf){
                const dataSendPost: I_PostSoliPerf = {
                    SolicitudPerfil: {
                        sinSopeRegiNumeSoli: 0,
                        sinSopeRegiNombPerf: PRMT_NOMB_SOPE,
                        sinSopeRegiDescPerf: PRMT_DETA_SOPE,
                        sinSopeRegiCocaProp: PRMT_CODI_PROP,
                        sinSopeRegiCocaPerf: dataMaesPerf.codigoCargo,
                        sinSopeRegiEstaSoli: 1,
                        sinSopeRegiTipoSoli: tipoSoli === "altaPerf" ? 1 : tipoSoli === "modiPerf" ? 2 : tipoSoli === "bajaPerf" ? 3 : 1,
                        
                        sinSopeRegiCodiPerf: (  tipoSoli === "altaPerf" && action === "creaSoli" ? 
                                                    ( tipoSoliPerf !== 1 && tipoSoli === "altaPerf" && action === "creaSoli" ? dataSelePerf ? dataSelePerf.codigoPerfil : 0 : 0 ) : 
                                                (tipoSoli === "modiPerf" || tipoSoli === "bajaPerf") && action === "creaSoli" ? perf ? perf.codigoPerfil : 0 
                                                : 0 ),
                        sinSopeRegiMarcBaja: 0,
                        sinSopeRegiUsuaRegi: session.UsuarioADCore
                    },
                    Sistemas: dataSistPost,
                    Accesos: dataAccePost
                } 
                console.log(dataSendPost);
                SINPRUS02_MUTA_SOLI_PERF.mutate({ BODY_POST: dataSendPost })
            }else{
                RnvToast({
                    rnv_notificationResponse: notf_cx,
                    rnv_classType: "rnv_ntf_error",
                    rnv_notificacionPosition: "bottomRight",
                    rnv_notificationIcon: <Icon path={mdiListBoxOutline} size={.8}/>,
                    rnv_notificationTitle: "¡ ADVERTENCIA !",
                    rnv_notificationMessage: "NO SE ENCONTRO INFORMACION REFERENTE SOBRE EL CARGO DE UNIDAD.",
                    rnv_notificationTime: 2
                });    
            }
        })
        .catch( () => {
            RnvToast({
                rnv_notificationResponse: notf_cx,
                rnv_classType: "rnv_ntf_warn",
                rnv_notificacionPosition: "bottomRight",
                rnv_notificationIcon: <Icon path={mdiListBoxOutline} size={.8}/>,
                rnv_notificationTitle: "¡ ADVERTENCIA !",
                rnv_notificationMessage: "POR FAVOR REVISE LOS CAMPOS DEL FORMULARIO.",
                rnv_notificationTime: 2
            });
        })
    }

    const onEditSoliPerf = () => {        
        RnvModalConfirm({
            rnvContext: modl_cx,
            typeStyle: "rnv_confirm_twb",
            typeConfirm: "rnv_que",
            rnv_title: '!ENVIO DE SOLICITUD!',
            rnv_content: `¿ESTA SEGURO DE EDITAR LA SOLICICTUD?`,
            rnv_onConfirm: () => { 
                formRef01.current?.validateFields().then( (it: I_FormSoliPerf) => {
                    //sinSosiRegiRegiExis: 1 si ya esta en base si no 0 si creo uno nuevo EN LOS ACCESOS.
                    const { PRMT_CODI_PROP, PRMT_NOMB_SOPE, PRMT_DETA_SOPE } = it
                    const postSistDomi = getDataPostSist( SistDomi.dataBckp, SistDomi.keysSele, 1, session.UsuarioNBCore )
                    const postSistInte = getDataPostSist( SistInte.dataBckp, SistInte.keysSele, 1, session.UsuarioNBCore )
                    const postSistExte = getDataPostSist( SistExte.dataBckp, SistExte.keysSele, 1, session.UsuarioNBCore )
                    const postSistRede = getDataPostSist( SistRede.dataBckp, SistRede.keysSele, 1, session.UsuarioNBCore )
                    let dataSistPost = [ ...postSistDomi, ...postSistInte, ...postSistExte, ...postSistRede ]
                    
                    if( accesNtb.keysSele.length > 0 ){
                        dataSistPost.push( { sinSosiRegiCodiSist: 3, sinSosiRegiCodiRole: accesNtb.perf, sinSosiRegiRegiExis: accesNtb.existent, sinSosiRegiUsuaNetb: session.UsuarioNBCore } )
                    }
                    if( accesSai.keysSele.length > 0 ){
                        dataSistPost.push( { sinSosiRegiCodiSist: 4, sinSosiRegiCodiRole: accesSai.perf, sinSosiRegiRegiExis: accesSai.existent, sinSosiRegiUsuaNetb: session.UsuarioNBCore } )
                    }
                    if( accesRnv.keysSele.length > 0 ){
                        dataSistPost.push( { sinSosiRegiCodiSist: 17, sinSosiRegiCodiRole: accesRnv.perf, sinSosiRegiRegiExis: accesRnv.existent, sinSosiRegiUsuaNetb: session.UsuarioNBCore } )
                    }
                    
                    const postAcceNtb = getDataPostAcce( accesNtb.dataBckp, accesNtb.keysSele, 3 , accesNtb.perf, PRMT_NOMB_SOPE );
                    const postAcceSai = getDataPostAcce( accesSai.dataBckp, accesSai.keysSele, 4 , accesSai.perf, PRMT_NOMB_SOPE );
                    const postAcceRnv = getDataPostAcce( accesRnv.dataBckp, accesRnv.keysSele, 17, accesRnv.perf, PRMT_NOMB_SOPE );
        
                    let dataAccePost = [ ...postAcceNtb, ...postAcceSai, ...postAcceRnv ]
        
                    if(dataMaesPerf){
                        if(dataSoliPerf){
                            const dataSendPost: I_PostSoliPerf = {
                                SolicitudPerfil: {
                                    sinSopeRegiNumeSoli: dataSoliPerf.numeroSolicitud,
                                    sinSopeRegiNombPerf: PRMT_NOMB_SOPE,
                                    sinSopeRegiDescPerf: PRMT_DETA_SOPE,
                                    sinSopeRegiCocaProp: PRMT_CODI_PROP,
                                    sinSopeRegiCocaPerf: dataMaesPerf.codigoCargo,
                                    sinSopeRegiEstaSoli: 1,
                                    sinSopeRegiTipoSoli: dataSoliPerf.tipoSolicitud,
                                    sinSopeRegiCodiPerf: dataSoliPerf.codigoPerfilModificar, 
                                    sinSopeRegiMarcBaja: 0,
                                    sinSopeRegiUsuaRegi: session.UsuarioADCore
                                },
                                Sistemas: dataSistPost,
                                Accesos: dataAccePost
                            } 
                            SINPRUS02_MUTA_SOLI_PERF.mutate({ BODY_POST: dataSendPost })
                        }
                    }else{
                        RnvToast({
                            rnv_notificationResponse: notf_cx,
                            rnv_classType: "rnv_ntf_error",
                            rnv_notificacionPosition: "bottomRight",
                            rnv_notificationIcon: <Icon path={mdiListBoxOutline} size={.8}/>,
                            rnv_notificationTitle: "¡ ADVERTENCIA !",
                            rnv_notificationMessage: "NO SE ENCONTRO INFORMACION REFERENTE SOBRE EL CARGO DE UNIDAD.",
                            rnv_notificationTime: 2
                        });    
                    }
                })
                .catch( () => {
                    RnvToast({
                        rnv_notificationResponse: notf_cx,
                        rnv_classType: "rnv_ntf_warn",
                        rnv_notificacionPosition: "bottomRight",
                        rnv_notificationIcon: <Icon path={mdiListBoxOutline} size={.8}/>,
                        rnv_notificationTitle: "¡ ADVERTENCIA !",
                        rnv_notificationMessage: "POR FAVOR REVISE LOS CAMPOS DEL FORMULARIO.",
                        rnv_notificationTime: 2
                    });
                })
            },
        })
    };

    const onDeleSoliPerf = ( record: I_DATA_SOLI_PERF ) => {
        RnvModalConfirm({
            rnvContext: modl_cx,
            typeStyle: "rnv_confirm_twb",
            typeConfirm: "rnv_err",
            rnv_title: '!BAJA DE SOLICITUD!',
            rnv_content: `¿ESTA SEGURO DE DAR DE BAJA A LA SOLICITUD ${ record.numeroSolicitud } ?`,
            rnv_onConfirm: () => { 
                const { sistemasDominio, sistemasIntegrados, sistemasRed, sistemasExternos } = record;

                const sis1 = sistemasDominio.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis2 = sistemasIntegrados.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    //sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiRole: it.perfilExistente === 0 ? it.codigoRol.split("|")[0] : it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis3 = sistemasRed.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis4 = sistemasExternos.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))
                
                const sistem = sis1.concat(sis2.concat(sis3.concat(sis4))) 

                const dataAccessEdit1 = sistemasIntegrados.find(it => it.codigoSistema == 3);
                const dataAccessEdit2 = sistemasIntegrados.find(it => it.codigoSistema == 4);
                const dataAccessEdit3 = sistemasIntegrados.find(it => it.codigoSistema == 17);

                let data0: I_PostDataAcce[] = [];
                let data1: I_PostDataAcce[] = [];
                let data2: I_PostDataAcce[] = [];

                if(dataAccessEdit1){
                    data0 = dataAccessEdit1.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    }))
                }
                if(dataAccessEdit2){
                    data1 = dataAccessEdit2.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    })) 
                }
                if(dataAccessEdit3){
                    data2 = dataAccessEdit3.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    })) 
                }

                const sendPostBodySol: I_PostSoliPerf = {
                    SolicitudPerfil: {
                        sinSopeRegiNumeSoli: record.numeroSolicitud,
                        sinSopeRegiNombPerf: record.nombrePerfil,
                        sinSopeRegiDescPerf: record.descripcionPerfil,
                        sinSopeRegiCocaProp: record.cargoPropietario,// a eligir 
                        sinSopeRegiCocaPerf: record.cargoPerfil,// cargo de la lista codigo cargpo
                        sinSopeRegiEstaSoli: record.estado,
                        sinSopeRegiTipoSoli: record.tipoSolicitud,
                        sinSopeRegiCodiPerf: record.codigoPerfilModificar,
                        sinSopeRegiMarcBaja: 9,
                        sinSopeRegiUsuaRegi: session.UsuarioADCore
                    },
                    Sistemas: sistem,
                    Accesos: data0!.concat(data1!.concat(data2!))
                }
                SINPRUS02_MUTA_SOLI_PERF.mutate({ BODY_POST: sendPostBodySol })
            },
        })
    }

    const onSendSoliPerf = ( record: I_DATA_SOLI_PERF ) => {        
        RnvModalConfirm({
            rnvContext: modl_cx,
            typeStyle: "rnv_confirm_twb",
            typeConfirm: "rnv_que",
            rnv_title: '!ENVIO DE SOLICITUD!',
            rnv_content: `¿ESTA SEGURO DE ENVIAR LA SOLICICTUD ${ record.numeroSolicitud } ?`,
            rnv_onConfirm: () => {
                const { sistemasDominio, sistemasIntegrados, sistemasRed, sistemasExternos } = record;

                const sis1 = sistemasDominio.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis2 = sistemasIntegrados.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.perfilExistente === 0 ? it.codigoRol.split("|")[0] : it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis3 = sistemasRed.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis4 = sistemasExternos.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))
                
                const sistem = sis1.concat(sis2.concat(sis3.concat(sis4))) 

                const dataAccessEdit1 = sistemasIntegrados.find(it => it.codigoSistema == 3);
                const dataAccessEdit2 = sistemasIntegrados.find(it => it.codigoSistema == 4);
                const dataAccessEdit3 = sistemasIntegrados.find(it => it.codigoSistema == 17);

                let data0: I_PostDataAcce[] = [];
                let data1: I_PostDataAcce[] = [];
                let data2: I_PostDataAcce[] = [];

                if(dataAccessEdit1){
                    data0 = dataAccessEdit1.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    }))
                }
                if(dataAccessEdit2){
                    data1 = dataAccessEdit2.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    })) 
                }

                if(dataAccessEdit3){
                    data2 = dataAccessEdit3.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    })) 
                }


                const sendPostBodySol: I_PostSoliPerf = {
                    SolicitudPerfil: {
                        sinSopeRegiNumeSoli: record.numeroSolicitud,
                        sinSopeRegiNombPerf: record.nombrePerfil,
                        sinSopeRegiDescPerf: record.descripcionPerfil,
                        sinSopeRegiCocaProp: record.cargoPropietario,// a eligir 
                        sinSopeRegiCocaPerf: record.cargoPerfil,// cargo de la lista codigo cargpo
                        sinSopeRegiEstaSoli: 2,
                        sinSopeRegiTipoSoli: record.tipoSolicitud,
                        sinSopeRegiCodiPerf: record.codigoPerfilModificar,
                        sinSopeRegiMarcBaja: 0,
                        sinSopeRegiUsuaRegi: session.UsuarioADCore
                    },
                    Sistemas: sistem,
                    Accesos: data0!.concat(data1!.concat(data2!))
                }
                SINPRUS02_MUTA_SOLI_PERF.mutate({ BODY_POST: sendPostBodySol })
            },
        })
    };

    const onAproSoliPerf = ( record: I_DATA_SOLI_PERF ) => {
        RnvModalConfirm({
            rnvContext: modl_cx,
            typeStyle: "rnv_confirm_twb",
            typeConfirm: "rnv_que",
            rnv_title: '!APROBACIÓN DE SOLICITUD!',
            rnv_content: `¿ESTA SEGURO DE QUERER APROBAR LA SOLICICTUD ${ record.numeroSolicitud } ?`,
            rnv_onConfirm: () => {
                const { sistemasDominio, sistemasIntegrados, sistemasRed, sistemasExternos } = record;

                const sis1 = sistemasDominio.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis2 = sistemasIntegrados.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    // sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiRole: it.perfilExistente === 0 ? it.codigoRol.split("|")[0] : it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis3 = sistemasRed.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis4 = sistemasExternos.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))
                
                const sistem = sis1.concat(sis2.concat(sis3.concat(sis4))) 

                const dataAccessEdit1 = sistemasIntegrados.find(it => it.codigoSistema == 3);
                const dataAccessEdit2 = sistemasIntegrados.find(it => it.codigoSistema == 4);
                const dataAccessEdit3 = sistemasIntegrados.find(it => it.codigoSistema == 17);

                let data0: I_PostDataAcce[] = [];
                let data1: I_PostDataAcce[] = [];
                let data2: I_PostDataAcce[] = [];

                if(dataAccessEdit1){
                    data0 = dataAccessEdit1.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    }))
                }
                if(dataAccessEdit2){
                    data1 = dataAccessEdit2.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    })) 
                }

                if(dataAccessEdit3){
                    data2 = dataAccessEdit3.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    })) 
                }


                const sendPostBodySol: I_PostSoliPerf = {
                    SolicitudPerfil: {
                        sinSopeRegiNumeSoli: record.numeroSolicitud,
                        sinSopeRegiNombPerf: record.nombrePerfil,
                        sinSopeRegiDescPerf: record.descripcionPerfil,
                        sinSopeRegiCocaProp: record.cargoPropietario,// a eligir 
                        sinSopeRegiCocaPerf: record.cargoPerfil,// cargo de la lista codigo cargpo
                        sinSopeRegiEstaSoli: 4,
                        sinSopeRegiTipoSoli: record.tipoSolicitud,
                        sinSopeRegiCodiPerf: record.codigoPerfilModificar,
                        sinSopeRegiMarcBaja: 0,
                        sinSopeRegiUsuaRegi: session.UsuarioADCore
                    },
                    Sistemas: sistem,
                    Accesos: data0!.concat(data1!.concat(data2!))
                }
                console.log(sendPostBodySol);
                SINPRUS02_MUTA_SOLI_PERF.mutate({ BODY_POST: sendPostBodySol })
            },
        })
    }

    const onRechSoliPerf = ( record: I_DATA_SOLI_PERF, PRMT_OBSE_RECHA: string ) => {
        RnvModalConfirm({
            rnvContext: modl_cx,
            typeStyle: "rnv_confirm_twb",
            typeConfirm: "rnv_que",
            rnv_title: '!RECHAZO DE SOLICITUD!',
            rnv_content: `¿ESTA SEGURO DE RECHAZAR LA SOLICICTUD ${ record.numeroSolicitud } ?`,
            rnv_onConfirm: () => {
                const { sistemasDominio, sistemasIntegrados, sistemasRed, sistemasExternos } = record;

                const sis1 = sistemasDominio.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis2 = sistemasIntegrados.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    // sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiRole: it.perfilExistente === 0 ? it.codigoRol.split("|")[0] : it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis3 = sistemasRed.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))

                const sis4 = sistemasExternos.map( it => ({ 
                    sinSosiRegiRegiExis: it.perfilExistente,
                    sinSosiRegiCodiRole: it.codigoRol.toString(),
                    sinSosiRegiCodiSist: it.codigoSistema,
                    sinSosiRegiUsuaNetb: it.usuarioNb
                }))
                
                const sistem = sis1.concat(sis2.concat(sis3.concat(sis4))) 

                const dataAccessEdit1 = sistemasIntegrados.find(it => it.codigoSistema == 3);
                const dataAccessEdit2 = sistemasIntegrados.find(it => it.codigoSistema == 4);
                const dataAccessEdit3 = sistemasIntegrados.find(it => it.codigoSistema == 17);

                let data0: I_PostDataAcce[] = [];
                let data1: I_PostDataAcce[] = [];
                let data2: I_PostDataAcce[] = [];

                if(dataAccessEdit1){
                    data0 = dataAccessEdit1.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    }))
                }
                if(dataAccessEdit2){
                    data1 = dataAccessEdit2.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    })) 
                }

                if(dataAccessEdit3){
                    data2 = dataAccessEdit3.accesos.map( it => ({
                        CodigoModulo: it.codigoModulo,
                        CodigoPrograma: it.codigoPrograma,
                        CodigoRol: it.codigoRol,
                        CodigoSistema: it.codigoSistema,
                        CodigoSubmodulo: it.codigoSubmodulo,
                        NombreRol: it.nombreRol
                    })) 
                }


                const sendPostBodySol: I_PostSoliPerf = {
                    SolicitudPerfil: {
                        sinSopeRegiNumeSoli: record.numeroSolicitud,
                        sinSopeRegiNombPerf: record.nombrePerfil,
                        sinSopeRegiDescPerf: record.descripcionPerfil,
                        sinSopeRegiCocaProp: record.cargoPropietario,// a eligir 
                        sinSopeRegiCocaPerf: record.cargoPerfil,// cargo de la lista codigo cargpo
                        sinSopeRegiEstaSoli: 3,
                        sinSopeRegiTipoSoli: record.tipoSolicitud,
                        sinSopeRegiCodiPerf: record.codigoPerfilModificar,
                        sinSopeRegiMarcBaja: 0,
                        sinSopeRegiObsePerf: PRMT_OBSE_RECHA === "" ? null: PRMT_OBSE_RECHA,
                        sinSopeRegiUsuaRegi: session.UsuarioADCore
                    },
                    Sistemas: sistem,
                    Accesos: data0!.concat(data1!.concat(data2!))
                }
                SINPRUS02_MUTA_SOLI_PERF.mutate({ BODY_POST: sendPostBodySol })
            },
        })
    }

    const onBajaPerfSoli = ( record: I_DATA_PERF_APRO ) => {
        RnvModalConfirm({
            rnvContext: modl_cx,
            typeStyle: "rnv_confirm_twb",
            typeConfirm: "rnv_que",
            rnv_title: '!RECHAZO DE SOLICITUD!',
            rnv_content: `¿ESTA SEGURO DE DAR DE BAJA AL PERFIL ${ record.codigoPerfil } ?`,
            rnv_onConfirm: () => {
                onRegiSoliPerf();
            },
        })
    }

    const onAutoSoliPerf = ( record: I_DATA_SOLI_PERF | null, AUTO_PARA: I_AUTO_PARAM[], COMI_AUTO: number, onChangeState: () => void ) => {
        if(record){
            RnvModalConfirm({
                rnvContext: modl_cx,
                typeStyle: "rnv_confirm_twb",
                typeConfirm: "rnv_war",
                rnv_title: '¡SOLICITUD DE AUTORIZACION!',
                rnv_content: `¿ESTA SEGURO DE SOLICITAR EL V.B. PARA LA SOLICITUD ${ record?.numeroSolicitud } ?`,
                rnv_onConfirm: () => {

                    const { sistemasDominio, sistemasIntegrados, sistemasRed, sistemasExternos } = record;
    
                    const sis1 = sistemasDominio.map( it => ({ 
                        sinSosiRegiRegiExis: it.perfilExistente,
                        sinSosiRegiCodiRole: it.codigoRol.toString(),
                        sinSosiRegiCodiSist: it.codigoSistema,
                        sinSosiRegiUsuaNetb: it.usuarioNb
                    }))
    
                    const sis2 = sistemasIntegrados.map( it => ({ 
                        sinSosiRegiRegiExis: it.perfilExistente,
                        // sinSosiRegiCodiRole: it.codigoRol.toString(),
                        sinSosiRegiCodiRole: it.perfilExistente === 0 ? it.codigoRol.split("|")[0] : it.codigoRol.toString(),
                        sinSosiRegiCodiSist: it.codigoSistema,
                        sinSosiRegiUsuaNetb: it.usuarioNb
                    }))
    
                    const sis3 = sistemasRed.map( it => ({ 
                        sinSosiRegiRegiExis: it.perfilExistente,
                        sinSosiRegiCodiRole: it.codigoRol.toString(),
                        sinSosiRegiCodiSist: it.codigoSistema,
                        sinSosiRegiUsuaNetb: it.usuarioNb
                    }))
    
                    const sis4 = sistemasExternos.map( it => ({ 
                        sinSosiRegiRegiExis: it.perfilExistente,
                        sinSosiRegiCodiRole: it.codigoRol.toString(),
                        sinSosiRegiCodiSist: it.codigoSistema,
                        sinSosiRegiUsuaNetb: it.usuarioNb
                    }))
                    
                    const sistem = sis1.concat(sis2.concat(sis3.concat(sis4))) 
    
                    const dataAccessEdit1 = sistemasIntegrados.find(it => it.codigoSistema == 3);
                    const dataAccessEdit2 = sistemasIntegrados.find(it => it.codigoSistema == 4);
                    const dataAccessEdit3 = sistemasIntegrados.find(it => it.codigoSistema == 17);
    
                    let data0: I_PostDataAcce[] = [];
                    let data1: I_PostDataAcce[] = [];
                    let data2: I_PostDataAcce[] = [];
    
                    if(dataAccessEdit1){
                        data0 = dataAccessEdit1.accesos.map( it => ({
                            CodigoModulo: it.codigoModulo,
                            CodigoPrograma: it.codigoPrograma,
                            CodigoRol: it.codigoRol,
                            CodigoSistema: it.codigoSistema,
                            CodigoSubmodulo: it.codigoSubmodulo,
                            NombreRol: it.nombreRol
                        }))
                    }
                    if(dataAccessEdit2){
                        data1 = dataAccessEdit2.accesos.map( it => ({
                            CodigoModulo: it.codigoModulo,
                            CodigoPrograma: it.codigoPrograma,
                            CodigoRol: it.codigoRol,
                            CodigoSistema: it.codigoSistema,
                            CodigoSubmodulo: it.codigoSubmodulo,
                            NombreRol: it.nombreRol
                        })) 
                    }
    
                    if(dataAccessEdit3){
                        data2 = dataAccessEdit3.accesos.map( it => ({
                            CodigoModulo: it.codigoModulo,
                            CodigoPrograma: it.codigoPrograma,
                            CodigoRol: it.codigoRol,
                            CodigoSistema: it.codigoSistema,
                            CodigoSubmodulo: it.codigoSubmodulo,
                            NombreRol: it.nombreRol
                        })) 
                    }
    
                    const sendPostBodySol = {
                        Metodo: "_@POST_RegiSolicitudPerfil",
                        SolicitudPerfil: {
                            sinSopeRegiNumeSoli: record.numeroSolicitud,
                            sinSopeRegiNombPerf: record.nombrePerfil,
                            sinSopeRegiDescPerf: record.descripcionPerfil,
                            sinSopeRegiCocaProp: record.cargoPropietario,// a eligir 
                            sinSopeRegiCocaPerf: record.cargoPerfil,// cargo de la lista codigo cargpo
                            sinSopeRegiEstaSoli: 5,
                            sinSopeRegiTipoSoli: record.tipoSolicitud,
                            sinSopeRegiCodiPerf: record.codigoPerfilModificar,
                            sinSopeRegiMarcBaja: 0,
                            sinSopeRegiUsuaRegi: session.UsuarioADCore
                        },
                        Sistemas: sistem,
                        Accesos: data0!.concat(data1!.concat(data2!))
                    }

                    const sendPostBodyRec = {
                        Metodo: "_@POST_RegiSolicitudPerfil",
                        SolicitudPerfil: {
                            sinSopeRegiNumeSoli: record.numeroSolicitud,
                            sinSopeRegiNombPerf: record.nombrePerfil,
                            sinSopeRegiDescPerf: record.descripcionPerfil,
                            sinSopeRegiCocaProp: record.cargoPropietario,// a eligir 
                            sinSopeRegiCocaPerf: record.cargoPerfil,// cargo de la lista codigo cargpo
                            sinSopeRegiEstaSoli: 4,
                            sinSopeRegiTipoSoli: record.tipoSolicitud,
                            sinSopeRegiCodiPerf: record.codigoPerfilModificar,
                            sinSopeRegiMarcBaja: 9,
                            sinSopeRegiUsuaRegi: session.UsuarioADCore
                        },
                        Sistemas: sistem,
                        Accesos: data0!.concat(data1!.concat(data2!))
                    }
                     
                    const soliAuto = { PROP_PRMT_AUTO: {
                        numeSoli: 0,
                        codiRenv: record.numeroSolicitud,
                        codiComi: AUTO_PARA[0].comite[0].admIncaRegiCodiCoau, 
                        codiRegl: COMI_AUTO,
                        codiModu: AUTO_PARA[0].codigoModulo,
                        codiSubm: AUTO_PARA[0].codigoSubModulo,
                        programa: AUTO_PARA[0].codigoPrograma,
                        timoCorr: 0,
                        timoPref: 0,
                        moneTran: 1, 
                        tipoCamb: 6.96, 
                        impoTran: 0, 
                        glosAuto: `V.B. PARA ${ record.tipoSolicitud === 1 ? "ALTA" : record.tipoSolicitud === 2 ? "MODIFICACION" : record.tipoSolicitud === 3 ? "BAJA" : "ALTA" } DE PERFIL POR SEGURIDAD DE INFORMACION NRO SOLICITUD:` + record.numeroSolicitud, 
                        obseAuto: "NINGUNA", 
                        acciAuto: [
                            {
                                tipoAcci: 1,
                                rutaServ: "/00.Gtwy.03/03/503/01/01/_@POST_RegiSolicitudPerfil", 
                                cuerEnvi: sendPostBodySol
                            },
                            {
                                tipoAcci: 2,
                                rutaServ: "/00.Gtwy.03/03/503/01/01/_@POST_RegiSolicitudPerfil", 
                                cuerEnvi: sendPostBodyRec
                            }
                        ]
                    } }
                    onRegiSoliAuto( soliAuto );
                    queryClient.removeQueries();
                    onChangeState()
                }
            })
        }
    }

    /************************************************ */
    return {
        formRef01,
        SINPRUS02_MUTA_SOLI_PERF_isPending: SINPRUS02_MUTA_SOLI_PERF.isPending,
        SINPRUS02_MUTA_AUTO_SOLI_PERF_isPending: isPendingRegiSoliAuto,
        onRegiSoliPerf,
        onEditSoliPerf,
        onDeleSoliPerf,
        onSendSoliPerf,
        onAproSoliPerf,
        onRechSoliPerf,
        onAutoSoliPerf,
        onBajaPerfSoli
    }
}