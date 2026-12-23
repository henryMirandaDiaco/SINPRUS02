import { FC, useContext, useEffect, useState } from "react";
import { I_AcceSistInte, I_DATA_MODU } from "../../../interfaces/I_SINPRUS02";
import { Button, Checkbox, Flex, Form, Select, Table, TableColumnsType } from "antd";
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna";
import Icon from "@mdi/react";
import { mdiDelete, mdiMinusCircle, mdiPencil, mdiPlus, mdiPlusCircle } from "@mdi/js";
import { RnvLoading } from "../../../../01.dynasty/components/UI/templates";
import { useListAcceSoliRnvo, useListPerfSist } from "../../../hooks";
import { TableSubm } from "../TableSubm/TableSubm";
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";
import { RnvModals } from "../../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/RnvModals";
import { FormRoleAcce } from "../../organisms/FormRoleAcce/FormRoleAcce";
import { getPerfAcceDefa } from "../../../utils/U_SinAcceSist";
import { useListAcceUsuaRnv } from "../../../hooks/useListAcceUsuaRnv/useListAcceUsuaRnv";
import { useListPerfAcce } from "../../../hooks/useListPerfAcce/useListPerfAcce";

interface I_TableAcceRnv {
    PRMT_TIPO_SIST: number;
    PRMT_DATA_ACCE: string[];
    PRMT_DATA_ACCE_COPY?: I_AcceSistInte;
    PRMT_NULL_PERF: boolean;
    PRMT_ADDI_PERF: boolean;
}

export const TableAcceRnv:FC<I_TableAcceRnv> = ( { PRMT_TIPO_SIST, PRMT_DATA_ACCE, PRMT_DATA_ACCE_COPY, PRMT_ADDI_PERF, PRMT_NULL_PERF } ) => {

    const [ FORM_PERF_SELE_SIST ] = Form.useForm()
    const { StateSINPRUS02: { dataSoliPerf, tipoSoli, action, tipoSoliPerf, PerfCopy, perf, dataSelePerf },EventSINPRUS02: { onSetDataAcce, onSeleAccePerf, setDataAccePef, setPerfNull, setRolePerf, setPerfAddi } } = useContext(AppRnvContext)

    const { LIST_SIN_PERF_SIST, LIST_SIN_PERF_SIST_isError, LIST_SIN_PERF_SIST_isLoading, CODI_PERF_DEFAULT, onChange_CODI_PERF_DEFA, SIN_PERF_SIST_FORM_REFE, VERI_SIN_MUTA_ROLE_isPending,SIN_PERF_SIST_ROLE_DEFA,STAT_SIN_PERF_NEW_ROLE,STAT_SIN_CHAN_COPY_PERF, onChange_STATE_NEW_ROLE, onChange_OBJEC_NEW_ROLE, onChange_STAT_CHAN_COPY, onRegiRoleAcce, onEditRoleAcce, onDeleRoleAcce } = useListPerfSist({ PRMT_TIPO_SIST, PRMT_KEYQ_LIST_PERF: "SIN_LIST_PERF_SIST" })
    //-creaSoli
    const { LIST_SIN_ACCE_RNV, LIST_SIN_ACCE_RNV_isLoading } = useListAcceUsuaRnv( { PRMT_CODI_PERF: CODI_PERF_DEFAULT, PRMT_CODI_SIST: 1, PRMT_CODI_MODU: 0, PRMT_CODI_SUBM: 0, PRMT_KEYQ_LIST_ACCE: "KEY_SIN_ACCE_RNV" }  );
    //-editSoli /// infoSoli
    const { CODI_PERF_SOLI_RNVO, LIST_SIN_ACCE_SOLI_RNVO, LIST_SIN_ACCE_SOLI_RNVO_isLoading } = useListAcceSoliRnvo({ PRMT_KEYQ_EDIT_LIST_ACCE: "LIST_ACCE_EDIT_RNVO", PRMT_NUME_SOLI: dataSoliPerf ? dataSoliPerf.numeroSolicitud : 0 });

    const { ACCE_RNV_PERF, LIST_ACCE_PERF_isLoading } = useListPerfAcce({ PRMT_KEYQ_LIST_ACCE_PERF:"KEY_ACCE_PERF_EXIST_SIST_RNV", PRMT_CODI_MODU: 0, PRMT_CODI_SUBM: 0, PRTM_CODI_PERF: perf ? perf.codigoPerfil : 0 });
    
    const [CHAN_ROLE_EDIT_SOLI, setCHAN_ROLE_EDIT_SOLI] = useState<boolean>(false)

    const columns: TableColumnsType<I_DATA_MODU> = [
        { 
            title: 'Código', 
            dataIndex: 'codigoModulo', 
            key: 'codigoModulo',
            // fixed: 'left',
            width: '10%',
            sorter: (a , b) => a.codigoModulo - b.codigoModulo,
            ...useSearchColumn<I_DATA_MODU>( { dataIndex: 'codigoModulo' } )
        },
        { 
            title: 'Descripción', 
            dataIndex: 'descripcionModulo', 
            key: 'descripcionModulo',
            width: '80%',
            sorter: (a , b) => a.descripcionModulo.localeCompare(b.descripcionModulo),
            ...useSearchColumn<I_DATA_MODU>( { dataIndex: 'descripcionModulo' } )
        },
        {
            title: 'Accion',
            dataIndex: 'accion',
            // fixed: 'right',
            width: '10%',
            render: ( _ , recodModu ) => (
                <Checkbox
                    className="rnv_chk_dft"
                    checked={ PRMT_DATA_ACCE.includes(recodModu.keyModu) }
                    disabled={ PRMT_NULL_PERF || action === "infoSoli" || action === "detaSoli" || tipoSoli === "bajaPerf" || tipoSoli === "view" }
                    onChange={ e => onSeleAccePerf( recodModu.keyModu, "", "", e.target.checked, PRMT_TIPO_SIST, 1 ) }
                />
            ),
        },
        Table.EXPAND_COLUMN
    ];

    useEffect(() => {
        if( action === "creaSoli" && tipoSoli === "altaPerf" ){
            if(!PerfCopy){
                onSetDataAcce( LIST_SIN_ACCE_RNV, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                FORM_PERF_SELE_SIST.setFieldsValue({
                    FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                })
            }else{
                if(!STAT_SIN_CHAN_COPY_PERF){
                    if(PRMT_DATA_ACCE_COPY){
                        if(PRMT_DATA_ACCE_COPY.codigoRol === null){
                            if( !PRMT_ADDI_PERF ){
                                FORM_PERF_SELE_SIST.setFieldsValue({
                                    FS_PERF_SIST: ""
                                })
                                setDataAccePef( [], "", 0, PRMT_TIPO_SIST )
                                setPerfNull(true, PRMT_TIPO_SIST)
                                onChange_STAT_CHAN_COPY(false)
                            }else{
                                onSetDataAcce( LIST_SIN_ACCE_RNV, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                                FORM_PERF_SELE_SIST.setFieldsValue({
                                    FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                                })
                                setPerfNull(false, PRMT_TIPO_SIST)
                            }
                        }else{
                            if( !PRMT_ADDI_PERF ){
                                const rolExist = LIST_SIN_PERF_SIST.findIndex( it => it.id.toString() === PRMT_DATA_ACCE_COPY.codigoRol )
                                if(rolExist === -1 ){
                                    setPerfNull(true, PRMT_TIPO_SIST)
                                    onChange_STAT_CHAN_COPY(false)
                                    setDataAccePef( [], "", 0, PRMT_TIPO_SIST )
                                }else{
                                    FORM_PERF_SELE_SIST.setFieldsValue({
                                        FS_PERF_SIST: LIST_SIN_PERF_SIST[rolExist].abreviacion
                                    })
                                    setDataAccePef( getPerfAcceDefa(PRMT_DATA_ACCE_COPY.modulos), LIST_SIN_PERF_SIST[rolExist].abreviacion, 1, PRMT_TIPO_SIST )
                                    setPerfNull(false, PRMT_TIPO_SIST)
                                }
                            }else{
                                FORM_PERF_SELE_SIST.setFieldsValue({
                                    FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                                })
                                setRolePerf( SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                                setPerfNull(false, PRMT_TIPO_SIST)
                            }
                        }
                    }
                }else{
                    if(!PRMT_ADDI_PERF){ 
                        onSetDataAcce( LIST_SIN_ACCE_RNV, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                        FORM_PERF_SELE_SIST.setFieldsValue({
                            FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                        })  
                        setPerfNull(false, PRMT_TIPO_SIST)
                    }else{
                        FORM_PERF_SELE_SIST.setFieldsValue({
                            FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                        })  
                        setRolePerf( SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                        setPerfNull(false, PRMT_TIPO_SIST)
                    }
                }
            }
        }
    }, [ action, tipoSoli, PerfCopy, LIST_SIN_ACCE_RNV, SIN_PERF_SIST_ROLE_DEFA, PRMT_DATA_ACCE_COPY, STAT_SIN_CHAN_COPY_PERF, PRMT_ADDI_PERF ])
    
    useEffect(() => {
        if(action === "editSoli" || action === "infoSoli" || action === "detaSoli"){
            if( !CHAN_ROLE_EDIT_SOLI ){
                if(!LIST_SIN_PERF_SIST_isLoading){
                    if(dataSoliPerf){
                        const { sistemasIntegrados } = dataSoliPerf
                        const sist = sistemasIntegrados.find( it => it.codigoSistema === PRMT_TIPO_SIST )
                        if(sist){
                            if( sist.perfilExistente === 0 ){
                                const { perfilExistente, codigoRol } = sist;
                                const role = codigoRol.split("|")
                                if (!LIST_SIN_PERF_SIST.some(item => item.abreviacion === role[0])){
                                    LIST_SIN_PERF_SIST.push( { id: LIST_SIN_PERF_SIST.length + 1, perfilExistente: perfilExistente, abreviacion: role[0], nombre: role[1] } )
                                }
                                onChange_OBJEC_NEW_ROLE({ perfilExistente: perfilExistente, abreviacion: role[0], nombre: role[1] })
                                setCHAN_ROLE_EDIT_SOLI(true)
                                setPerfAddi(true, PRMT_TIPO_SIST)
                            }
                        }
                    }
                }
            }
        }
    }, [LIST_SIN_ACCE_RNV, dataSoliPerf, LIST_SIN_PERF_SIST, PRMT_ADDI_PERF, action])

    useEffect(() => {
        if( (tipoSoli === "altaPerf" && action === "editSoli") || (tipoSoli === "modiPerf" && action === "editSoli") ){
            if(!CHAN_ROLE_EDIT_SOLI){
                if(!LIST_SIN_ACCE_SOLI_RNVO_isLoading){
                    onSetDataAcce( LIST_SIN_ACCE_SOLI_RNVO, CODI_PERF_SOLI_RNVO, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                    FORM_PERF_SELE_SIST.setFieldsValue({
                        FS_PERF_SIST: CODI_PERF_SOLI_RNVO
                    })
                }
            }else{
                if(SIN_PERF_SIST_ROLE_DEFA.abreviacion === ""){
                    setPerfNull(true, PRMT_TIPO_SIST)
                }else{
                    onSetDataAcce( LIST_SIN_ACCE_SOLI_RNVO, CODI_PERF_SOLI_RNVO, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                    FORM_PERF_SELE_SIST.setFieldsValue({
                        FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                    })
                    setPerfNull(false, PRMT_TIPO_SIST)
                }

            }
        }
    }, [action, tipoSoli, LIST_SIN_ACCE_SOLI_RNVO, CODI_PERF_SOLI_RNVO, SIN_PERF_SIST_ROLE_DEFA, FORM_PERF_SELE_SIST ])

    useEffect(() => {
        if( action === "infoSoli" || action === "detaSoli" ){
            if(!LIST_SIN_ACCE_SOLI_RNVO_isLoading){
                if(!PRMT_ADDI_PERF){
                    onSetDataAcce( LIST_SIN_ACCE_SOLI_RNVO, CODI_PERF_SOLI_RNVO, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                    FORM_PERF_SELE_SIST.setFieldsValue({
                        FS_PERF_SIST: CODI_PERF_SOLI_RNVO
                    })
                }else{
                    onSetDataAcce( LIST_SIN_ACCE_SOLI_RNVO, CODI_PERF_SOLI_RNVO, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                    FORM_PERF_SELE_SIST.setFieldsValue({
                        FS_PERF_SIST: CODI_PERF_SOLI_RNVO
                    })
                }
            }
        }
    }, [LIST_SIN_ACCE_SOLI_RNVO, CODI_PERF_SOLI_RNVO, SIN_PERF_SIST_ROLE_DEFA, action, PRMT_ADDI_PERF])

    useEffect(() => {
        if((action === "creaSoli" && tipoSoli === "modiPerf") || (action === "creaSoli" && tipoSoli === "bajaPerf") || ( action === "perfDeta" && tipoSoli === "view" ) ){            
            if(!LIST_SIN_ACCE_RNV_isLoading){
                if(!LIST_ACCE_PERF_isLoading){
                    if(!CHAN_ROLE_EDIT_SOLI){
                        if(!PRMT_ADDI_PERF){
                            if( ACCE_RNV_PERF.codigoRol === null ){                                
                                FORM_PERF_SELE_SIST.setFieldsValue({
                                    FS_PERF_SIST: ""
                                })
                                setDataAccePef( [], "", 0, PRMT_TIPO_SIST )
                                setPerfNull(true, PRMT_TIPO_SIST)
                            }else{
                                onSetDataAcce( LIST_SIN_ACCE_RNV, ACCE_RNV_PERF.codigoRol, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                                const rolExist = LIST_SIN_PERF_SIST.findIndex( it => it.id.toString() === ACCE_RNV_PERF.codigoRol )                                
                                if(rolExist === -1){
                                    FORM_PERF_SELE_SIST.setFieldsValue({
                                        FS_PERF_SIST: ""
                                    })
                                    setPerfNull(true, PRMT_TIPO_SIST)
                                }else{
                                    FORM_PERF_SELE_SIST.setFieldsValue({
                                        FS_PERF_SIST: LIST_SIN_PERF_SIST[rolExist].abreviacion
                                    })
                                    setDataAccePef( getPerfAcceDefa(ACCE_RNV_PERF.modulos), LIST_SIN_PERF_SIST[rolExist].abreviacion, 1, 17 )
                                    setPerfNull(false, PRMT_TIPO_SIST)
                                }
                            }
                        }else{
                            onSetDataAcce( LIST_SIN_ACCE_RNV, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                            FORM_PERF_SELE_SIST.setFieldsValue({
                                FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                            })
                            setPerfNull(false, PRMT_TIPO_SIST)
                        }
                    }else{
                        if(!PRMT_ADDI_PERF){
                            onSetDataAcce( LIST_SIN_ACCE_RNV, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                            FORM_PERF_SELE_SIST.setFieldsValue({
                                FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                            })
                            setPerfNull(false, PRMT_TIPO_SIST)
                        }else{
                            onSetDataAcce( LIST_SIN_ACCE_RNV, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                            FORM_PERF_SELE_SIST.setFieldsValue({
                                FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                            })
                            setPerfNull(false, PRMT_TIPO_SIST)
                        }
                    }
                }
            }
        }
    }, [PRMT_TIPO_SIST, LIST_SIN_ACCE_RNV, SIN_PERF_SIST_ROLE_DEFA, LIST_SIN_ACCE_SOLI_RNVO, CODI_PERF_SOLI_RNVO, action, PRMT_ADDI_PERF, tipoSoliPerf, dataSelePerf, ACCE_RNV_PERF, CHAN_ROLE_EDIT_SOLI, LIST_SIN_PERF_SIST ])
    

    return (
        <Flex vertical gap={8}>
            <RnvLoading rnv_Loading={LIST_ACCE_PERF_isLoading} >
                <Form
                    form={FORM_PERF_SELE_SIST}
                    style={{ width: '100%' }}
                >
                    <Flex
                        wrap="wrap"
                        // align="center"
                        justify="center"
                        gap={8}
                        style={{ width: '100%' }}
                    >
                        <Form.Item
                            label="Renuevo"
                            name="FS_PERF_SIST"
                            rules={[
                                {
                                    required: true,
                                    message: "Porfavor Seleccione un Perfil RNV"
                                }
                            ]}
                            style={{
                                flex: '1 1 260px', // Crece para llenar espacio; baja de fila en pantallas estrechas
                                minWidth: 0,
                                marginBottom: 0,
                            }}
                        >
                            <Select
                                showSearch
                                size="small"
                                placeholder="Seleccione un perfil renuevo"
                                loading={LIST_SIN_PERF_SIST_isLoading}
                                disabled={
                                    PRMT_ADDI_PERF ||
                                    action === "infoSoli" ||
                                    action === "detaSoli" ||
                                    tipoSoli === "bajaPerf" ||
                                    tipoSoli === "view"
                                }
                                status={LIST_SIN_PERF_SIST_isError ? "error" : ""}
                                onChange={(value) => {
                                    const indice = LIST_SIN_PERF_SIST.find((it) => it.abreviacion == value);
                                    if (indice) {
                                        onChange_CODI_PERF_DEFA(indice.id);
                                        onChange_OBJEC_NEW_ROLE({ nombre: "", perfilExistente: 1, abreviacion: value });
                                        onChange_STAT_CHAN_COPY(true);
                                        setCHAN_ROLE_EDIT_SOLI(true);
                                    }
                                }}
                                filterOption={(input, option) => {
                                    const children = option?.children?.toString().toLocaleUpperCase() || "";
                                    return children.includes(input.toLocaleUpperCase());
                                }}
                            >
                                {LIST_SIN_PERF_SIST.map((item, index) => (
                                    <Select.Option key={index} value={item.abreviacion}>
                                        {item.id + " - " + item.abreviacion + " - " + item.nombre}
                                    </Select.Option>
                                ))}
                            </Select>
                        </Form.Item>

                        {!(
                            action === "infoSoli" ||
                            action === "detaSoli" ||
                            tipoSoli === "bajaPerf" ||
                            (action === "perfDeta" && tipoSoli === "view")
                        ) && (
                            <Flex gap={5} justify="flex-start" style={{ flexShrink: 0 }}>
                                {!PRMT_ADDI_PERF ? (
                                    <Button
                                        className="rnv_btp_dft"
                                        size="small"
                                        icon={<Icon path={mdiPlus} size={0.8} />}
                                        onClick={() => onChange_STATE_NEW_ROLE(true)}
                                        iconPosition="start"
                                        style={{marginTop: 4}}
                                    >
                                        Añadir
                                    </Button>
                                ) : (
                                    <>
                                        <Button
                                            className="rnv_btp_dft"
                                            size="small"
                                            icon={<Icon path={mdiPencil} size={0.8} />}
                                            onClick={() => onChange_STATE_NEW_ROLE(true)}
                                            iconPosition="start"
                                            style={{marginTop: 4}}
                                        >
                                            Editar
                                        </Button>
                                        <Button
                                            className="rnv_btp_dft"
                                            size="small"
                                            icon={<Icon path={mdiDelete} size={0.8} />}
                                            onClick={() => {
                                                onDeleRoleAcce(
                                                    LIST_SIN_PERF_SIST.find(
                                                        (it) => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion
                                                    )
                                                );
                                            }}
                                            iconPosition="start"
                                            style={{marginTop: 4}}
                                        >
                                            Eliminar
                                        </Button>
                                    </>
                                )}
                            </Flex>
                        )}
                    </Flex>
                    {/* <Form.Item
                        label="Renuevo:"
                        name="FS_PERF_SIST"
                        style={{
                            marginBottom: 0,
                            width: "100%",
                        }}
                        rules={[
                            {
                                required: true,
                                message: "Porfavor Seleccione un Perfil RNV",
                            },
                        ]}
                    >
                        <Space.Compact block style={{ width: "100%" }}>
                            <Select
                                size="small"
                                showSearch
                                style={{ flex: 1, minWidth: 0, margin: 0 }}
                                placeholder="Seleccione un perfil renuevo"
                                loading={LIST_SIN_PERF_SIST_isLoading}
                                disabled={
                                    PRMT_ADDI_PERF ||
                                    action === "infoSoli" ||
                                    action === "detaSoli" ||
                                    tipoSoli === "bajaPerf" ||
                                    tipoSoli === "view"
                                }
                                status={LIST_SIN_PERF_SIST_isError ? "error" : undefined}
                                onChange={(value) => {
                                    const indice = LIST_SIN_PERF_SIST.find((it) => it.abreviacion == value);
                                    if (indice) {
                                        onChange_CODI_PERF_DEFA(indice.id);
                                        onChange_OBJEC_NEW_ROLE({
                                            nombre: "",
                                            perfilExistente: 1,
                                            abreviacion: value,
                                        });
                                        onChange_STAT_CHAN_COPY(true);
                                        setCHAN_ROLE_EDIT_SOLI(true);
                                    }
                                }}
                                filterOption={(input, option) => {
                                    const children = option?.children?.toString().toLocaleUpperCase() || "";
                                    return children.includes(input.toLocaleUpperCase());
                                }}
                            >
                                {LIST_SIN_PERF_SIST.map((item, index) => (
                                    <Select.Option key={index} value={item.abreviacion}>
                                        {`${item.id} - ${item.abreviacion} - ${item.nombre}`}
                                    </Select.Option>
                                ))}
                            </Select>

                            {!ocultarAccionesRnv && !PRMT_ADDI_PERF && (
                                <Button
                                    className="rnv_btp_dft"
                                    size="small"
                                    icon={<Icon path={mdiPlus} size={0.8} />}
                                    onClick={() => onChange_STATE_NEW_ROLE(true)}
                                    iconPosition={'start'}
                                > Añadir </Button>
                            )}

                            {!ocultarAccionesRnv && PRMT_ADDI_PERF && (
                                <Button
                                    className="rnv_btp_dft"
                                    size="small"
                                    icon={<Icon path={mdiPencil} size={0.8} />}
                                    onClick={() => onChange_STATE_NEW_ROLE(true)}
                                    iconPosition={'start'}
                                > Editar </Button>
                            )}

                            {!ocultarAccionesRnv && PRMT_ADDI_PERF && (
                                <Button
                                    className="rnv_btp_dft"
                                    size="small"
                                    icon={<Icon path={mdiDelete} size={0.8} />}
                                    onClick={() => {
                                        const encontrado = LIST_SIN_PERF_SIST.find(
                                            (it) => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion
                                        );
                                        if (encontrado) {
                                            onDeleRoleAcce(encontrado);
                                        }
                                    }}
                                    iconPosition={'start'}
                                > Eliminar </Button>
                            )}
                        </Space.Compact>
                    </Form.Item> */}
                </Form>
            </RnvLoading>
            <RnvLoading rnv_Loading={ action == "creaSoli" ? LIST_SIN_ACCE_RNV_isLoading : action === "editSoli" || action === "detaSoli" || action === "infoSoli" ? LIST_SIN_ACCE_SOLI_RNVO_isLoading : false }>
                <Table
                    columns={ columns }
                    dataSource={ 
                        action === "creaSoli" || action === "editSoli" ? LIST_SIN_ACCE_RNV : 
                        action === "detaSoli" || action === "infoSoli" || tipoSoli === "bajaPerf" ? 
                        LIST_SIN_ACCE_SOLI_RNVO.filter( it => PRMT_DATA_ACCE.includes(it.keyModu) ) : 
                        LIST_SIN_ACCE_RNV
                    }
                    bordered
                    size="small"
                    style={{ width: '100%' }}
                    showSorterTooltip={ false }
                    pagination={ { pageSize: 10 } }
                    rowKey={"keyModu"}
                    // scroll={{ x: 'max-content' }}
                    expandable={{
                        expandedRowRender: ( record ) => <TableSubm PRMT_MODU_ACCE={record} PRMT_DATA_ACCE={PRMT_DATA_ACCE} PRMT_TIPO_SIST={PRMT_TIPO_SIST} PRMT_NULL_PERF={PRMT_NULL_PERF} />,
                        expandIcon: ({ expanded, onExpand, record }) =>
                            expanded
                            ? ( <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiMinusCircle} size={.8} /> } onClick={e => onExpand(record, e)} />)
                            : ( <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiPlusCircle} size={.8} /> } onClick={e => onExpand(record, e)} />)
                    }}
                />
            </RnvLoading>
            <RnvModals 
                centered 
                width={800} 
                destroyOnClose
                loading={VERI_SIN_MUTA_ROLE_isPending}
                open={STAT_SIN_PERF_NEW_ROLE} 
                title="Registro de Nuevo Rol" 
                rnv_TextBtnSucc={ PRMT_ADDI_PERF ? "Modificar" : "Registrar" }
                rnv_typeEventModap={ PRMT_ADDI_PERF ? "rnv_edi" : "rnv_reg" } 
                rnv_onSucc={ PRMT_ADDI_PERF ? () => onEditRoleAcce( LIST_SIN_PERF_SIST.find( it => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion ) ) : onRegiRoleAcce  } 
                rnv_onCanc={ () => onChange_STATE_NEW_ROLE(false) } 
            >
                <FormRoleAcce key={PRMT_TIPO_SIST} tipoForm={ PRMT_ADDI_PERF ? "editRole" : "creaRole"} formRef02={SIN_PERF_SIST_FORM_REFE} dataRoleAcce={LIST_SIN_PERF_SIST.find( it => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion )} />            
            </RnvModals>
        </Flex>
    )
}
