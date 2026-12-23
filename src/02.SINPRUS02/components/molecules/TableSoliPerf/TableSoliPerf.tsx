import { FC, useContext, useState } from "react";
import { I_DATA_CARG, I_DATA_SOLI_PERF } from "../../../interfaces/I_SINPRUS02";
import { Badge, Button, Flex, Table, TableColumnsType, Tag, Tooltip } from "antd";
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna";
import Icon from "@mdi/react";
import { mdiAccountCog, mdiAccountKey, mdiClose, mdiDelete, mdiEye, mdiKeyArrowRight, mdiPencil, mdiSend, mdiTimeline } from "@mdi/js";
import { RnvModals } from "../../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/RnvModals";
import { InfoSoliPerf } from "../../atoms";
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";
import { RnvLoading } from "../../../../01.dynasty/components/UI/templates";
import { ContextAccion } from "../../../contexts/contextAcci/ContextAcci";
import { useViewAuto } from "../../../../01.dynasty/hooks/03.Gtwy/98/03/useViewAuto";
/*********************************************************/
//import { LIBADMAUTO01 } from "libADMAUTO01/lib-admauto01";
import { CardInfoAd2 } from "../../../../01.dynasty/components/LN/98/molecules/CardInfoAd2/CardInfoAd2";
/*********************************************************/
interface I_TableSoliPerf {
    PerfSoliDad: I_DATA_CARG;
    REGLA_COMI_AUTO: number; 
}

export const TableSoliPerf:FC<I_TableSoliPerf> = ( { PerfSoliDad, REGLA_COMI_AUTO } ) => {

    const { StateSINPRUS02: { dataSoliPerf }, EventSINPRUS02: { onNavigateView, setEditSoliPerf, setDataCarg } } = useContext(AppRnvContext)
    //const contextAuth = useContext(AppRnvContext)
    const { METO_ACCI: { onDeleSoliPerf, onSendSoliPerf, onAutoSoliPerf }, PARA_ACCI: { SINPRUS02_MUTA_SOLI_PERF_isPending } } = useContext(ContextAccion)
    const [ SoliPerf, setSoliPerf ] = useState<I_DATA_SOLI_PERF | null>(null)
    const [ StateModalSoliPerf, setStateModalSoliPerf ] = useState(false)

    const [ VALOR_REGLA, setVALOR_REGLA ] = useState<number>(0)
    const { PARA_AUTO, PARA_AUTO_isLoading, PARA_AUTO_isError, onGetParamAuto } = useViewAuto( { Modulo: 503, SubModulo: 1, Programa: 2, Evento: 1, CodiRegl: REGLA_COMI_AUTO, valores: [ { valueNume: VALOR_REGLA, valueCade: "" } ] } );

    const [modalVisble, setmodalVisble] = useState<number | null>(null)
    const handleOpenModal = (key: number) => {
        setmodalVisble(key); // Mostrar el modal solo para el ítem con la clave seleccionada
    };     
    const handleCloseModal = () => {
        setmodalVisble(null); // Cerrar el modal
    };

    const COLU_SUBT_SOPE : TableColumnsType<I_DATA_SOLI_PERF> = [
        {
            title: 'Nro Soli.',
            dataIndex: 'numeroSolicitud',
            sortDirections: ['ascend', 'descend'],
            // fixed: 'left',
            width: '7%',
            sorter: (a, b) => a.numeroSolicitud - b.numeroSolicitud,
            ...useSearchColumn<I_DATA_SOLI_PERF>( { dataIndex: 'numeroSolicitud' } )
        },
        {
            title: 'Perfil',
            dataIndex: 'nombrePerfil',
            sortDirections: ['ascend', 'descend'],
            fixed: 'left',
            width: '20%',    
            sorter: (a, b) => a.nombrePerfil.localeCompare(b.nombrePerfil),
            ...useSearchColumn<I_DATA_SOLI_PERF>( { dataIndex: 'nombrePerfil' } )
        },
        {
            title: 'Cargo de Propietario',
            dataIndex: 'descripcionCargoPropietario',
            sortDirections: ['ascend', 'descend'],
            width: '20%',
            sorter: (a, b) => a.descripcionCargoPropietario.localeCompare(b.descripcionCargoPropietario),
            ...useSearchColumn<I_DATA_SOLI_PERF>( { dataIndex: 'descripcionCargoPropietario' } )
        },
        {
            title: 'Cargo de Perfil',
            dataIndex: 'descripcionCargoPerfil',
            sortDirections: ['ascend', 'descend'],
            width: '20%',
            sorter: (a, b) => a.descripcionCargoPerfil.localeCompare(b.descripcionCargoPerfil),
            ...useSearchColumn<I_DATA_SOLI_PERF>( { dataIndex: 'descripcionCargoPerfil' } )
        },
        {
            title: 'Tipo',
            dataIndex: 'descripcionTipoSolicitud',
            sortDirections: ['ascend', 'descend'],
            width: '10%',
            sorter: (a, b) => a.descripcionTipoSolicitud.localeCompare(b.descripcionTipoSolicitud),
            ...useSearchColumn<I_DATA_SOLI_PERF>( { dataIndex: 'descripcionTipoSolicitud' } ),
            render: ( _ , record ) => ( 
                <Tag color={ record.tipoSolicitud === 1 ? "green" : record.tipoSolicitud === 2 ? "warning" : record.tipoSolicitud === 3 ? "red" : "default" } >{ record.descripcionTipoSolicitud }</Tag>
            )
        },
        {
            title: 'Estado',
            dataIndex: 'descripcionEstado',
            sortDirections: ['ascend', 'descend'],
            width: '10%',
            sorter: (a, b) => a.descripcionEstado.localeCompare(b.descripcionEstado),
            ...useSearchColumn<I_DATA_SOLI_PERF>( { dataIndex: 'descripcionEstado' } )
        },
        {
            title: 'TimeLine',
            dataIndex: 'estado',
            fixed: 'right',
            width: '5%',
            render: ( _ , record ) => (
                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiTimeline} size={.8} rotate={-90} /> } onClick={ () => { setSoliPerf(record), setStateModalSoliPerf(true) } }/>
            )
        },
        {
            title: 'Acciones',
            dataIndex: 'acciones',
            fixed: 'right',
            width: '8%',
            render: ( _ , record ) => (
                <Flex align="center" justify="center" gap={15}>
                    {
                        record.solicitante == 1 && record.ejecutor == 0 && record.propietario == 0 ? 
                            record.estado == 1 ?
                            <>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiSend} size={.8} rotate={-35} /> } onClick={ () => {
                                    onSendSoliPerf(record)
                                }}/>

                                {
                                    record.tipoSolicitud === 3 ? 
                                    <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                        onNavigateView( 4, "detaSoli", 'altaPerf' )
                                        setEditSoliPerf(record)
                                        setDataCarg(PerfSoliDad)
                                    }}/>
                                    :<Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiPencil} size={.8} /> } onClick={ () => {
                                        onNavigateView( 2, "editSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                        setEditSoliPerf(record)
                                        setDataCarg(PerfSoliDad)
                                    } }/>
                                }
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                            </>
                            :record.estado == 3 ?
                            <>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiPencil} size={.8} /> } onClick={ () => {
                                    onNavigateView( 2, "editSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                    setEditSoliPerf(record)
                                    setDataCarg(PerfSoliDad)
                                } }/>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                            </>
                            : <Tooltip placement="topLeft" title={"Solicitud en proceso..."}> <Icon className="rnv_icon_info" path={mdiAccountCog} size={1} /> </Tooltip>
                        : record.propietario == 1 && record.solicitante == 0 && record.ejecutor == 0 ?
                            record.estado == 2 ?
                            <>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                    onNavigateView( 3, "infoSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                    setEditSoliPerf(record)
                                    setDataCarg(PerfSoliDad)
                                }}/>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                            </>
                            : <Tooltip placement="topLeft" title={"Solicitud en proceso..."}> <Icon className="rnv_icon_info" path={mdiAccountCog} size={1} /> </Tooltip>
                        : record.ejecutor == 1 && record.solicitante == 0 && record.propietario == 0 ? 
                            record.estado == 4 ?
                            <>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiKeyArrowRight} size={.8} /> } onClick={ () => {  
                                    setVALOR_REGLA(record.estado)
                                    setEditSoliPerf(record)
                                    onGetParamAuto()
                                    handleOpenModal(record.numeroSolicitud)
                                }}/>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                    onNavigateView( 4, "detaSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                    setEditSoliPerf(record)
                                    setDataCarg(PerfSoliDad)
                                }}/>
                                {
                                    record.solicitudAutorizacion ? null : <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                                }
                                {
                                    PARA_AUTO_isError || PARA_AUTO.length === 0 ? null :
                                        // <LIBADMAUTO01
                                        //     key={record.numeroSolicitud}
                                        //     propsRoot={{ context: contextAuth }}
                                        //     propsLibAuto01={{
                                        //         handleCloseModalAuto: () => handleCloseModal(),
                                        //         onAutoRegiTranscAuto: () => {
                                        //             onAutoSoliPerf( dataSoliPerf, PARA_AUTO, REGLA_COMI_AUTO, handleCloseModal )
                                        //         },
                                        //         loadgAuto: PARA_AUTO_isLoading,
                                        //         numeTrans: record.numeroSolicitud,
                                        //         openModal: modalVisble === record.numeroSolicitud,
                                        //         paramAuto: PARA_AUTO,
                                        //     }}
                                        // />
                                        <RnvModals 
                                            key={record.numeroSolicitud}
                                            title='Autorizacion de Transaccion (Diaconia FRIF-IFD)' 
                                            rnv_typeEventModap='rnv_dyna' 
                                            width={700} 
                                            open={ modalVisble === record.numeroSolicitud }
                                            loading={ PARA_AUTO_isLoading } 
                                            rnv_onCanc={ handleCloseModal }
                                            closable={false}
                                            maskClosable={false}
                                            destroyOnClose
                                            children2={ 
                                                <>
                                                    { 
                                                        record.solicitudAutorizacion ? null : 
                                                            <Button className="rnv_btp_dft" key="rnv_bts_onSucc" icon={ <Icon path={mdiAccountKey} size={.8} /> } 
                                                                onClick={ () => {
                                                                    onAutoSoliPerf( dataSoliPerf, PARA_AUTO, REGLA_COMI_AUTO, handleCloseModal )} }
                                                            > Solicitar Autorizacion </Button>  
                                                    } 
                                                    <Button className="rnv_bts_dft" key="rnv_bts_onCanc" icon={ <Icon path={mdiClose} size={.8} /> } onClick={ handleCloseModal }> {record.solicitudAutorizacion ? "Volver" : "Cancelar"} </Button>
                                                </>
                                            }
                                        >
                                            {
                                                record.solicitudAutorizacion ?
                                                <Badge.Ribbon text={ "Solicitud en espera...." } color="orange" >
                                                    <CardInfoAd2 key={record.numeroSolicitud} PRMS_AUTO={PARA_AUTO} />
                                                </Badge.Ribbon>
                                                : <CardInfoAd2 key={record.numeroSolicitud} PRMS_AUTO={PARA_AUTO} />
                                            }
                                        </RnvModals>
                                }
                                
                            </>
                            : <Tooltip placement="topLeft" title={"Solicitud en proceso..."}> <Icon className="rnv_icon_info" path={mdiAccountCog} size={1} /> </Tooltip>
                        : record.ejecutor == 0 && record.solicitante == 1 && record.propietario == 1 ? 
                            record.estado == 1 ?
                            <>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiSend} size={.8} rotate={-35} /> } onClick={ () => {
                                    onSendSoliPerf(record)
                                }}/>

                                {
                                    record.tipoSolicitud === 3 ? 
                                    <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                        onNavigateView( 4, "detaSoli", 'altaPerf' )
                                        setEditSoliPerf(record)
                                        setDataCarg(PerfSoliDad)
                                    }}/>
                                    :<Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiPencil} size={.8} /> } onClick={ () => {
                                        onNavigateView( 2, "editSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                        setEditSoliPerf(record)
                                        setDataCarg(PerfSoliDad)
                                    } }/>
                                }
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                            </>
                            : 
                            record.estado == 2 ?
                            <>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                    onNavigateView( 3, "infoSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                    setEditSoliPerf(record)
                                    setDataCarg(PerfSoliDad)
                                }}/>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                            </> 
                            :record.estado == 3 ?
                            <>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiPencil} size={.8} /> } onClick={ () => {
                                    onNavigateView( 2, "editSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                    setEditSoliPerf(record)
                                    setDataCarg(PerfSoliDad)
                                } }/>
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                            </>
                            : record.estado == 4 ?
                                <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                    onNavigateView( 4, "detaSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                    setEditSoliPerf(record)
                                    setDataCarg(PerfSoliDad)
                                }}/>
                            : null
                        :
                        record.solicitante == 0 && record.propietario == 1 && record.ejecutor == 1 ? 
                            record.estado == 2 ?
                                <>
                                    <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                        onNavigateView( 3, "infoSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                        setEditSoliPerf(record)
                                        setDataCarg(PerfSoliDad)
                                    }}/>
                                    <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                                </> 
                            : record.estado == 4 ?
                                <>
                                    <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiKeyArrowRight} size={.8} /> } onClick={ () => {  
                                        setVALOR_REGLA(record.estado)
                                        setEditSoliPerf(record)
                                        onGetParamAuto()
                                        handleOpenModal(record.numeroSolicitud)
                                    }}/>
                                    <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                        onNavigateView( 4, "detaSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                        setEditSoliPerf(record)
                                        setDataCarg(PerfSoliDad)
                                    }}/>

                                    {
                                        record.solicitudAutorizacion ? null : <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => onDeleSoliPerf(record)}/>
                                    }

                                    {
                                        PARA_AUTO_isError || PARA_AUTO.length === 0 ? null :
                                            // <LIBADMAUTO01
                                            //     key={record.numeroSolicitud}
                                            //     propsRoot={{ context: contextAuth }}
                                            //     propsLibAuto01={{
                                            //         handleCloseModalAuto: () => handleCloseModal(),
                                            //         onAutoRegiTranscAuto: () => {
                                            //             onAutoSoliPerf( dataSoliPerf, PARA_AUTO, REGLA_COMI_AUTO, handleCloseModal )
                                            //         },
                                            //         loadgAuto: PARA_AUTO_isLoading,
                                            //         numeTrans: record.numeroSolicitud,
                                            //         openModal: modalVisble === record.numeroSolicitud,
                                            //         paramAuto: PARA_AUTO,                                                    
                                            //     }}
                                            // />
                                            <RnvModals 
                                                key={record.numeroSolicitud}
                                                title='Autorizacion de Transaccion (Diaconia FRIF-IFD)' 
                                                rnv_typeEventModap='rnv_dyna' 
                                                width={700} 
                                                open={ modalVisble === record.numeroSolicitud }
                                                loading={ PARA_AUTO_isLoading } 
                                                rnv_onCanc={ handleCloseModal }
                                                closable={false}
                                                maskClosable={false}
                                                destroyOnClose
                                                children2={ 
                                                    <>
                                                        { record.solicitudAutorizacion ? null : <Button className="rnv_btp_dft" key="rnv_bts_onSucc" icon={ <Icon path={mdiAccountKey} size={.8} /> } onClick={ () => {onAutoSoliPerf( dataSoliPerf, PARA_AUTO, REGLA_COMI_AUTO, handleCloseModal )} }> Solicitar Autorizacion </Button>  } 
                                                        <Button className="rnv_bts_dft" key="rnv_bts_onCanc" icon={ <Icon path={mdiClose} size={.8} /> } onClick={ handleCloseModal }> {record.solicitudAutorizacion ? "Volver" : "Cancelar"} </Button>
                                                    </>
                                                }
                                            >
                                                {
                                                    record.solicitudAutorizacion ?
                                                    <Badge.Ribbon text={ "Solicitud en espera...." } color="orange" >
                                                        <CardInfoAd2 key={record.numeroSolicitud} PRMS_AUTO={PARA_AUTO} />
                                                    </Badge.Ribbon>
                                                    : <CardInfoAd2 key={record.numeroSolicitud} PRMS_AUTO={PARA_AUTO} />
                                                }
                                            </RnvModals>
                                    }
                                </>
                            : null 
                        : record.solicitante == 0 && record.propietario == 0 && record.ejecutor == 0 ?
                            <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                onNavigateView( 4, "detaSoli", ( record.tipoSolicitud === 1 ? 'altaPerf' : record.tipoSolicitud === 2 ? 'modiPerf' : record.tipoSolicitud === 3 ? 'bajaPerf' : 'altaPerf' ) )
                                setEditSoliPerf(record)
                                setDataCarg(PerfSoliDad)
                            }}/>
                        : null
                    }
                </Flex>   
            )
        },
    ]
    
    return (
        <>  
            <RnvLoading rnv_Loading={SINPRUS02_MUTA_SOLI_PERF_isPending || PARA_AUTO_isLoading } >
                {
                    PerfSoliDad.solicitudPerfil.length ===  0 ? <p>No se tiene solicitudes de perfiles para mostrar.</p> :
                    <>
                        <Table 
                            size="small"
                            columns={COLU_SUBT_SOPE}
                            dataSource={PerfSoliDad.solicitudPerfil}
                            rowKey="numeroSolicitud"
                            bordered
                            scroll={{ x: 'max-content' }}
                        />
                    </>
                }
                <RnvModals 
                    centered
                    width={500} 
                    title="Estado de Solicitud" 
                    open={StateModalSoliPerf} 
                    destroyOnClose 
                    rnv_onCanc={ () => setStateModalSoliPerf(false) } 
                    rnv_typeEventModap="rnv_inf" 
                    rnv_TextBtnCanc="Volver" >
                    <InfoSoliPerf record={SoliPerf} />
                </RnvModals>
            </RnvLoading>
        </>
    )
}