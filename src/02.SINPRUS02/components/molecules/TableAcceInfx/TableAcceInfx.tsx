import { Button, Checkbox, Flex, Form, Select, Table, TableColumnsType } from "antd";
import { FC, useContext, useEffect, useState } from "react";
import { I_AcceSistInte, I_DATA_MODU, I_DataAcceSoli } from "../../../interfaces/I_SINPRUS02";
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna";
import Icon from "@mdi/react";
import { mdiDelete, mdiMinusCircle, mdiPencil, mdiPlus, mdiPlusCircle } from "@mdi/js";
import { RnvLoading } from "../../../../01.dynasty/components/UI/templates";
import { useListAcceSoliInfx, useListPerfSist } from "../../../hooks";
import { useListAcceUsua } from "../../../hooks/useListAcceUsua/useListAcceUsua";
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";
import { RnvModals } from "../../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/RnvModals";
import { FormRoleAcce } from "../../organisms/FormRoleAcce/FormRoleAcce";
import { TableSubm } from "../TableSubm/TableSubm";
import { getPerfAcceDefa } from "../../../utils/U_SinAcceSist";
import { useListPerfAcce } from "../../../hooks/useListPerfAcce/useListPerfAcce";

interface I_TableAcceInfx {
    PRMT_TIPO_SIST: number;
    PRMT_DATA_ACCE: string[];
    PRMT_DATA_ACCE_COPY?: I_AcceSistInte;
    PRMT_LIST_ACCE_SOLI?: I_DataAcceSoli[];
    PRMT_NULL_PERF: boolean;
    PRMT_ADDI_PERF: boolean;
}

export const TableAcceInfx:FC<I_TableAcceInfx> = ( { PRMT_TIPO_SIST, PRMT_DATA_ACCE, PRMT_LIST_ACCE_SOLI, PRMT_DATA_ACCE_COPY, PRMT_NULL_PERF, PRMT_ADDI_PERF } ) => {

    const { StateSINPRUS02: { action, tipoSoli, PerfCopy, dataSoliPerf, tipoSoliPerf, dataSelePerf, perf }, EventSINPRUS02: { onSetDataAcce, onSeleAccePerf, setDataAccePef, setPerfNull, setRolePerf, setPerfAddi } } = useContext(AppRnvContext);
    const [ FORM_PERF_SELE_SIST ] = Form.useForm()
    
    const { LIST_SIN_PERF_SIST, LIST_SIN_PERF_SIST_isError, LIST_SIN_PERF_SIST_isLoading, SIN_PERF_SIST_FORM_REFE, VERI_SIN_MUTA_ROLE_isPending,SIN_PERF_SIST_ROLE_DEFA,STAT_SIN_PERF_NEW_ROLE,STAT_SIN_CHAN_COPY_PERF, onChange_STATE_NEW_ROLE, onChange_OBJEC_NEW_ROLE, onChange_STAT_CHAN_COPY, onRegiRoleAcce, onEditRoleAcce, onDeleRoleAcce } = useListPerfSist({ PRMT_TIPO_SIST, PRMT_KEYQ_LIST_PERF: "SIN_LIST_PERF_SIST" })
    
    const { LIST_SIN_ACCE_IFX, LIST_SIN_ACCE_IFX_isLoading } = useListAcceUsua( { PRMT_USER: SIN_PERF_SIST_ROLE_DEFA, PRMT_CODI_SIST: ( PRMT_TIPO_SIST == 3 ? 1 : 2 ), PRMT_CODI_MODU: 0, PRMT_CODI_SUBM: 0, PRMT_KEYQ_LIST_ACCE: "KEY_SIN_ACCE_IFX" } );
    
    const { CODI_PERF_SOLI_INFX, LIST_SIN_ACCE_SOLI_INFX, LIST_SIN_ACCE_SOLI_INFX_isLoading } = useListAcceSoliInfx( { PRMT_KEYQ_LIST_SOLI_ACCE: "LIST_ACCE_SOLI_INFX", PRMT_CODI_MODU: 0, PRMT_CODI_SUBM: 0, PRMT_CODI_SIST: ( PRMT_TIPO_SIST === 3 ? 1 : PRMT_TIPO_SIST === 4 ? 2 : 1 ), PRMT_LIST_ACCE: PRMT_LIST_ACCE_SOLI ? PRMT_LIST_ACCE_SOLI : [] })
    
    const [CHAN_ROLE_EDIT_SOLI, setCHAN_ROLE_EDIT_SOLI] = useState<boolean>(false)

    const { ACCE_NTB_PERF, ACCE_SAI_PERF, LIST_ACCE_PERF_isLoading } = useListPerfAcce({ PRMT_KEYQ_LIST_ACCE_PERF:"KEY_ACCE_PERF_EXIST_SIST", PRMT_CODI_MODU: 0, PRMT_CODI_SUBM: 0, PRTM_CODI_PERF: perf ? perf.codigoPerfil : 0 });
    
    const columns: TableColumnsType<I_DATA_MODU> = [
        { 
            title: 'Código', 
            dataIndex: 'codigoModulo', 
            key: 'codigoModulo',
            width: '10%',
            fixed: 'left',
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
            fixed: 'right',
            width: '10%',
            render: (_: JSX.Element, recodModu: I_DATA_MODU) => (
                <Checkbox
                    className="rnv_chk_dft"
                    checked={ PRMT_DATA_ACCE.includes(recodModu.keyModu) }
                    disabled={ PRMT_NULL_PERF || action === "infoSoli" || action === "detaSoli" || tipoSoli === "bajaPerf" || tipoSoli === "view"}
                    // disabled={ action === "infoSoli" || action === "detaSoli" || tipoSoli === "bajaPerf" || COPY_PERF_NO_EXIS || ACCE_MODI_EXIT_SOPE_NTB}
                    onChange={ e => onSeleAccePerf( recodModu.keyModu, "", "", e.target.checked, PRMT_TIPO_SIST, 1 ) }
                />
            ),
        },
        Table.EXPAND_COLUMN,
    ];

    useEffect(() => {
        if( action === "creaSoli" && tipoSoli === "altaPerf" ){
            if(!PerfCopy){
                onSetDataAcce( LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                FORM_PERF_SELE_SIST.setFieldsValue({
                    FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                })
            }else{
                if(!STAT_SIN_CHAN_COPY_PERF){
                    if(PRMT_DATA_ACCE_COPY){
                        if(PRMT_DATA_ACCE_COPY.codigoRol === null){
                            if( !PRMT_ADDI_PERF ){
                                FORM_PERF_SELE_SIST.setFieldsValue({
                                    FS_PERF_SIST: "",
                                    FS_PRMT_CODI_ROLE: ""
                                })
                                setDataAccePef( [], "", 0, PRMT_TIPO_SIST )
                                setPerfNull(true, PRMT_TIPO_SIST)
                                onChange_STAT_CHAN_COPY(false)
                            }else{
                                onSetDataAcce( LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                                FORM_PERF_SELE_SIST.setFieldsValue({
                                    FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                                })
                                setPerfNull(false, PRMT_TIPO_SIST)
                            }
                        }else{
                            if( !PRMT_ADDI_PERF ){
                                const rolExist = LIST_SIN_PERF_SIST.findIndex( it => it.abreviacion === PRMT_DATA_ACCE_COPY.codigoRol )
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
                        onSetDataAcce( LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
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
    }, [ action, tipoSoli, PerfCopy, LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA, PRMT_DATA_ACCE_COPY, STAT_SIN_CHAN_COPY_PERF, PRMT_ADDI_PERF ])
    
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
    }, [LIST_SIN_ACCE_IFX, dataSoliPerf, LIST_SIN_PERF_SIST, PRMT_ADDI_PERF, action])

    useEffect(() => {
        if( (tipoSoli === "altaPerf" && action === "editSoli") || (tipoSoli === "modiPerf" && action === "editSoli") ){
            if(!CHAN_ROLE_EDIT_SOLI){
                if(!LIST_SIN_ACCE_SOLI_INFX_isLoading){                    
                    onSetDataAcce( LIST_SIN_ACCE_SOLI_INFX, CODI_PERF_SOLI_INFX, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                    FORM_PERF_SELE_SIST.setFieldsValue({
                        FS_PERF_SIST: CODI_PERF_SOLI_INFX
                    })
                }
            }else{                
                onSetDataAcce( LIST_SIN_ACCE_SOLI_INFX, CODI_PERF_SOLI_INFX, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                FORM_PERF_SELE_SIST.setFieldsValue({
                    FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                })
            }
        }
    }, [action, tipoSoli, LIST_SIN_ACCE_SOLI_INFX, CODI_PERF_SOLI_INFX, SIN_PERF_SIST_ROLE_DEFA, PRMT_LIST_ACCE_SOLI, FORM_PERF_SELE_SIST ])



    
    useEffect(() => {
        if( action === "infoSoli" || action === "detaSoli" ){
            if(!LIST_SIN_ACCE_SOLI_INFX_isLoading){
                if(!PRMT_ADDI_PERF){
                    onSetDataAcce( LIST_SIN_ACCE_SOLI_INFX, CODI_PERF_SOLI_INFX, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                    FORM_PERF_SELE_SIST.setFieldsValue({
                        FS_PERF_SIST: CODI_PERF_SOLI_INFX
                    })
                }else{
                    onSetDataAcce( LIST_SIN_ACCE_SOLI_INFX, CODI_PERF_SOLI_INFX, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                    FORM_PERF_SELE_SIST.setFieldsValue({
                        FS_PERF_SIST: CODI_PERF_SOLI_INFX
                    })
                }
            }
        }
    }, [LIST_SIN_ACCE_SOLI_INFX, CODI_PERF_SOLI_INFX, SIN_PERF_SIST_ROLE_DEFA, PRMT_LIST_ACCE_SOLI, action, PRMT_ADDI_PERF])

    useEffect(() => {
        if( (action === "creaSoli" && tipoSoli === "modiPerf") || ( action === "creaSoli" && tipoSoli === "bajaPerf") || ( action === "perfDeta" && tipoSoli === "view" ) ){
            if(!LIST_SIN_ACCE_IFX_isLoading){
                if(!LIST_ACCE_PERF_isLoading){
                    if(!CHAN_ROLE_EDIT_SOLI){
                        if( !PRMT_ADDI_PERF ){
                            if(PRMT_TIPO_SIST === 3){
                                if(ACCE_NTB_PERF.codigoRol === null){
                                    setPerfNull(true, PRMT_TIPO_SIST)
                                }else{
                                    onSetDataAcce( LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                                    FORM_PERF_SELE_SIST.setFieldsValue({
                                        FS_PERF_SIST: ACCE_NTB_PERF.codigoRol
                                    })
                                    setDataAccePef( getPerfAcceDefa(ACCE_NTB_PERF.modulos), ACCE_NTB_PERF.codigoRol, 1, 3 )
                                    setPerfNull(false, PRMT_TIPO_SIST)
                                }
                            }
                            if(PRMT_TIPO_SIST === 4){
                                if(ACCE_SAI_PERF.codigoRol === null){
                                    setPerfNull(true, PRMT_TIPO_SIST)
                                }else{
                                    onSetDataAcce( LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                                    FORM_PERF_SELE_SIST.setFieldsValue({
                                        FS_PERF_SIST: ACCE_SAI_PERF.codigoRol
                                    })
                                    setDataAccePef( getPerfAcceDefa(ACCE_SAI_PERF.modulos), ACCE_SAI_PERF.codigoRol, 1, 4 )
                                    setPerfNull(false, PRMT_TIPO_SIST)
                                }
                            }
                        }else{
                            onSetDataAcce( LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                            FORM_PERF_SELE_SIST.setFieldsValue({
                                FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                            })
                            setPerfNull(false, PRMT_TIPO_SIST)
                        }
                    }else{
                        if(!LIST_SIN_ACCE_IFX_isLoading){
                            if( !PRMT_ADDI_PERF ){
                                onSetDataAcce( LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                                FORM_PERF_SELE_SIST.setFieldsValue({
                                    FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                                })
                                setPerfNull(false, PRMT_TIPO_SIST)
                            }else{
                                onSetDataAcce( LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA.abreviacion, SIN_PERF_SIST_ROLE_DEFA.perfilExistente, PRMT_TIPO_SIST )
                                FORM_PERF_SELE_SIST.setFieldsValue({
                                    FS_PERF_SIST: SIN_PERF_SIST_ROLE_DEFA.abreviacion
                                })
                                setPerfNull(false, PRMT_TIPO_SIST)
                            }
                        }
                    }
                }
            }
        }
    }, [PRMT_TIPO_SIST, LIST_SIN_ACCE_IFX, SIN_PERF_SIST_ROLE_DEFA, LIST_SIN_ACCE_SOLI_INFX, CODI_PERF_SOLI_INFX, action, PRMT_ADDI_PERF, tipoSoliPerf, dataSelePerf, ACCE_NTB_PERF, ACCE_SAI_PERF, CHAN_ROLE_EDIT_SOLI])

    return (
        <div style={{width:'100%'}}>
            <Form
                form={FORM_PERF_SELE_SIST}
                style={{ width: '100%', marginBottom: 0 }}
            >
                <Flex
                    // align="center"
                    justify="center"
                    gap={8}
                    style={{ width: '100%', paddingBottom: 10 }}
                >
                    <Form.Item
                        label={PRMT_TIPO_SIST == 3 ? "Netbank" : "Sai"}
                        name="FS_PERF_SIST"
                        labelCol={{ flex: "70px" }} // 👈 Ancho por defecto del label
                        wrapperCol={{ flex: 1 }}
                        style={{
                            flex: 1,
                            minWidth: 0, // Evita que el Select desborde el contenedor Flex
                            marginBottom: 0,
                        }}
                    >
                        <Select
                            size="small"
                            showSearch
                            style={{ width: '100%' }}
                            placeholder="Seleccione un perfil..."
                            loading={LIST_SIN_PERF_SIST_isLoading}
                            status={LIST_SIN_PERF_SIST_isError ? "error" : ""}
                            disabled={
                                PRMT_ADDI_PERF ||
                                action === "infoSoli" ||
                                action === "detaSoli" ||
                                tipoSoli === "bajaPerf" ||
                                tipoSoli === "view"
                            }
                            onChange={(value) => {
                                onChange_OBJEC_NEW_ROLE({ nombre: "", perfilExistente: 1, abreviacion: value });
                                onChange_STAT_CHAN_COPY(true);
                                setCHAN_ROLE_EDIT_SOLI(true);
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
                        <Flex gap={5} style={{ flexShrink: 0 }}>
                            {!PRMT_ADDI_PERF ? (
                                <Button
                                    className="rnv_btp_dft"
                                    size="small"
                                    style={{marginTop: 4}}
                                    icon={<Icon path={mdiPlus} size={0.8} />}
                                    onClick={() => onChange_STATE_NEW_ROLE(true)}
                                    iconPosition="start"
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
                                        style={{marginTop: 4}}
                                        className="rnv_btp_dft"
                                        size="small"
                                        icon={<Icon path={mdiDelete} size={0.8} />}
                                        onClick={() =>
                                            onDeleRoleAcce(
                                                LIST_SIN_PERF_SIST.find(
                                                    (it) => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion
                                                )
                                            )
                                        }
                                        iconPosition="start"
                                    >
                                        Eliminar
                                    </Button>
                                </>
                            )}
                        </Flex>
                    )}
                </Flex>
            </Form>
            <RnvLoading rnv_Loading={ action == "creaSoli" ? (LIST_SIN_ACCE_IFX_isLoading || LIST_SIN_PERF_SIST_isLoading) : action === "editSoli" || action === "detaSoli" || action === "infoSoli" ? LIST_SIN_ACCE_SOLI_INFX_isLoading : false }>
                <Table
                    columns={ columns }
                    dataSource={ 
                        action === "creaSoli" || action === "editSoli" ? LIST_SIN_ACCE_IFX : 
                        action === "detaSoli" || action === "infoSoli" || tipoSoli === "bajaPerf" ? 
                        LIST_SIN_ACCE_SOLI_INFX.filter( it => PRMT_DATA_ACCE.includes(it.keyModu) ) : LIST_SIN_ACCE_IFX
                    }
                    size="small"
                    bordered
                    style={{ width: '100%' }}
                    showSorterTooltip={ false }
                    pagination={ { pageSize: 10 } }
                    rowKey={"keyModu"}
                    scroll={{ x: 'max-content' }}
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
                    loading={VERI_SIN_MUTA_ROLE_isPending}
                    destroyOnClose
                    open={STAT_SIN_PERF_NEW_ROLE} 
                    title={PRMT_ADDI_PERF ? "Edicion de Rol" : "Registro de Rol" }
                    rnv_typeEventModap={ PRMT_ADDI_PERF ? "rnv_edi" : "rnv_reg" } 
                    rnv_onSucc={ PRMT_ADDI_PERF ? () => onEditRoleAcce( LIST_SIN_PERF_SIST.find( it => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion ) ) : onRegiRoleAcce }
                    rnv_onCanc={ () => onChange_STATE_NEW_ROLE(false) } 
                >
                    <FormRoleAcce key={PRMT_TIPO_SIST} tipoForm={ PRMT_ADDI_PERF ? "editRole" : "creaRole"} formRef02={SIN_PERF_SIST_FORM_REFE} dataRoleAcce={ LIST_SIN_PERF_SIST.find( it => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion ) } />            
                </RnvModals>
        </div>
        // <Flex vertical gap={8}>
        //     <Form
        //         form={FORM_PERF_SELE_SIST}
        //         style={{ width: '100%' }}
        //     >
        //         <Flex
        //             gap={8}
        //             wrap="wrap"
        //             align="center"
        //             style={{ width: "100%" }}
        //         >

        //             <Form.Item
        //                 label={PRMT_TIPO_SIST == 3 ? "Netbank" : "Sai"}
        //                 name="FS_PERF_SIST"
        //                 style={{
        //                     marginBottom: 0,
        //                     flex: "1 1 220px",
        //                     minWidth: 0,
        //                 }}
        //             >
        //                 <Space.Compact block style={{ width: "100%" }}>
        //                     <Select
        //                         size="small"
        //                         showSearch
        //                         style={{ flex: 1, minWidth: 0, margin: 0 }}
        //                         placeholder="Seleccione un perfil..."
        //                         loading={LIST_SIN_PERF_SIST_isLoading}
        //                         status={LIST_SIN_PERF_SIST_isError ? "error" : undefined}
        //                         disabled={
        //                             PRMT_ADDI_PERF ||
        //                             action === "infoSoli" ||
        //                             action === "detaSoli" ||
        //                             tipoSoli === "bajaPerf" ||
        //                             tipoSoli === "view"
        //                         }
        //                         onChange={(value) => {
        //                             onChange_OBJEC_NEW_ROLE({ nombre: "", perfilExistente: 1, abreviacion: value });
        //                             onChange_STAT_CHAN_COPY(true);
        //                             setCHAN_ROLE_EDIT_SOLI(true);
        //                         }}
        //                         filterOption={(input, option) => {
        //                             const children = option?.children?.toString().toLocaleUpperCase() || "";
        //                             return children.includes(input.toLocaleUpperCase());
        //                         }}
        //                     >
        //                         {LIST_SIN_PERF_SIST.map((item, index) => (
        //                             <Select.Option key={index} value={item.abreviacion}>
        //                                 {item.id + " - " + item.abreviacion + " - " + item.nombre}
        //                             </Select.Option>
        //                         ))}
        //                     </Select>

        //                     {!isReadOnlyPerf && (
        //                         !PRMT_ADDI_PERF ? (
        //                             <Button
        //                                 className="rnv_btp_dft"
        //                                 size="small"
        //                                 icon={<Icon path={mdiPlus} size={0.8} />}
        //                                 onClick={() => onChange_STATE_NEW_ROLE(true)}
        //                                 iconPosition={'start'}
        //                             > Añadir </Button>
        //                         ) : (
        //                             <>
        //                                 <Button
        //                                     className="rnv_btp_dft"
        //                                     size="small"
        //                                     icon={<Icon path={mdiPencil} size={0.8} />}
        //                                     onClick={() => onChange_STATE_NEW_ROLE(true)}
        //                                     iconPosition={'start'}
        //                                 > Editar </Button>
        //                                 <Button
        //                                     className="rnv_btp_dft"
        //                                     size="small"
        //                                     icon={<Icon path={mdiDelete} size={0.8} />}
        //                                     onClick={() =>
        //                                         onDeleRoleAcce(
        //                                             LIST_SIN_PERF_SIST.find(
        //                                                 (it) => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion
        //                                             )
        //                                         )
        //                                     }
        //                                     iconPosition={'start'}
        //                                 > Eliminar </Button>
        //                             </>
        //                         )
        //                     )}
        //                 </Space.Compact>
        //             </Form.Item>
        //         </Flex>
        //     </Form>
            
        //     <RnvLoading rnv_Loading={ action == "creaSoli" ? (LIST_SIN_ACCE_IFX_isLoading || LIST_SIN_PERF_SIST_isLoading) : action === "editSoli" || action === "detaSoli" || action === "infoSoli" ? LIST_SIN_ACCE_SOLI_INFX_isLoading : false }>
        //         <div style={{width:'100%'}}>
        //             <Table
        //                 columns={ columns }
        //                 dataSource={ 
        //                     action === "creaSoli" || action === "editSoli" ? LIST_SIN_ACCE_IFX : 
        //                     action === "detaSoli" || action === "infoSoli" || tipoSoli === "bajaPerf" ? 
        //                     LIST_SIN_ACCE_SOLI_INFX.filter( it => PRMT_DATA_ACCE.includes(it.keyModu) ) : LIST_SIN_ACCE_IFX
        //                 }
        //                 size="small"
        //                 bordered
        //                 // tableLayout="fixed"
        //                 style={{ width: '100%' }}
        //                 showSorterTooltip={ false }
        //                 pagination={ { pageSize: 10 } }
        //                 rowKey={"keyModu"}
        //                 // scroll={{ x: 'max-content' }}
        //                 expandable={{
        //                     expandedRowRender: ( record ) => <TableSubm PRMT_MODU_ACCE={record} PRMT_DATA_ACCE={PRMT_DATA_ACCE} PRMT_TIPO_SIST={PRMT_TIPO_SIST} PRMT_NULL_PERF={PRMT_NULL_PERF} />,
        //                     expandIcon: ({ expanded, onExpand, record }) =>
        //                         expanded    
        //                         ? ( <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiMinusCircle} size={.8} /> } onClick={e => onExpand(record, e)} />)
        //                         : ( <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiPlusCircle} size={.8} /> } onClick={e => onExpand(record, e)} />)
        //                 }}
        //             />
        //         </div>
        //     </RnvLoading>
        //         <RnvModals
        //             centered 
        //             width={800} 
        //             loading={VERI_SIN_MUTA_ROLE_isPending}
        //             destroyOnClose
        //             open={STAT_SIN_PERF_NEW_ROLE} 
        //             title={PRMT_ADDI_PERF ? "Edicion de Rol" : "Registro de Rol" }
        //             rnv_typeEventModap={ PRMT_ADDI_PERF ? "rnv_edi" : "rnv_reg" } 
        //             rnv_onSucc={ PRMT_ADDI_PERF ? () => onEditRoleAcce( LIST_SIN_PERF_SIST.find( it => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion ) ) : onRegiRoleAcce }
        //             rnv_onCanc={ () => onChange_STATE_NEW_ROLE(false) } 
        //         >
        //             <FormRoleAcce key={PRMT_TIPO_SIST} tipoForm={ PRMT_ADDI_PERF ? "editRole" : "creaRole"} formRef02={SIN_PERF_SIST_FORM_REFE} dataRoleAcce={ LIST_SIN_PERF_SIST.find( it => it.abreviacion === SIN_PERF_SIST_ROLE_DEFA.abreviacion ) } />            
        //         </RnvModals>
        // </Flex>
    )
}
