import { Button, Checkbox, Flex, Table, TableColumnsType } from "antd"
import { FC, useContext, useEffect } from "react"
import { I_DATA_SIST } from "../../../interfaces/I_SINPRUS02"
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna"
import Icon from "@mdi/react"
import { mdiFormatListCheckbox, mdiMinusCircle, mdiPlaylistCheck, mdiPlusCircle } from "@mdi/js"
import { RnvLoading } from "../../../../01.dynasty/components/UI/templates"
import { useListRoleSist } from "../../../hooks"
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext"
import { TableRole } from "../TableRole/TableRole"
import { getPerfSistRole, getSistEdit } from "../../../utils/U_SinSistRole"
import { useListPerfAcce } from "../../../hooks/useListPerfAcce/useListPerfAcce"

interface I_TableRoleSist {
    PRMT_CODI_SIST?: number; 
    PRMT_CODI_ROLE?: string;
    PRMT_TIPO_SIST: number;
    PRMT_DATA_SIST: string[];
}

export const TableRoleSist:FC<I_TableRoleSist> = ( { PRMT_CODI_SIST = 0, PRMT_CODI_ROLE = "", PRMT_TIPO_SIST, PRMT_DATA_SIST } ) => {

    const { StateSINPRUS02: { action, tipoSoli, dataSoliPerf, perf }, EventSINPRUS02: { onSetDataSist, onSeleSistPerf, setDataSistEdit } } = useContext(AppRnvContext)
    const { LIST_SIRO_SIN, LIST_SIRO_SIN_isLoading } = useListRoleSist( { PRMT_CODI_SIST, PRMT_CODI_ROLE, PRMT_TIPO_SIST, PRMT_KEYQ_SIRO: "SINF_SIST_ROLE" } );
    const { SIST_DOMI_PERF, SIST_INTE_PERF, SIST_EXTE_PERF, SIST_REDE_PERF, LIST_ACCE_PERF_isLoading } = useListPerfAcce({ PRMT_KEYQ_LIST_ACCE_PERF:"KEY_ACCE_PERF_EXIST", PRMT_CODI_MODU: 0, PRMT_CODI_SUBM: 0, PRTM_CODI_PERF: perf ? perf.codigoPerfil : 0 });

    const colums: TableColumnsType<I_DATA_SIST>  = [
        {
            title: "Sistema",
            key: "codigoSistema",
            dataIndex:"codigoSistema",
            fixed: 'left',
            sorter: (a , b) => a.codigoSistema - b.codigoSistema,
            ...useSearchColumn<I_DATA_SIST>( { dataIndex: 'codigoSistema' } )
        },
        {
            title: "Descripcion",
            key: "descripcionSistema",
            dataIndex:"descripcionSistema",
            fixed: 'left',
            sorter: (a , b) => a.descripcionSistema.localeCompare(b.descripcionSistema),
            ...useSearchColumn<I_DATA_SIST>( { dataIndex: 'descripcionSistema' } )
        },
        {
            title: "Nivel",
            key: "descripcionNivelSistema",
            dataIndex:"descripcionNivelSistema",
            sorter: (a , b) => a.descripcionNivelSistema.localeCompare(b.descripcionNivelSistema),
            ...useSearchColumn<I_DATA_SIST>( { dataIndex: 'descripcionNivelSistema' } )
        },
        {
            title: "Tipo Sistema",
            key: "descripcionTipoSistema",
            dataIndex:"descripcionTipoSistema",
            sorter: (a , b) => a.descripcionTipoSistema.localeCompare(b.descripcionTipoSistema),
            ...useSearchColumn<I_DATA_SIST>( { dataIndex: 'descripcionTipoSistema' } )
        },
        {
            title: 'Accion',
            key: 'accion',
            fixed: 'right',
            render: ( _: JSX.Element, record: I_DATA_SIST) => (
                <Checkbox
                    disabled={ action === "infoSoli" || action === "detaSoli" || tipoSoli === "bajaPerf" || tipoSoli === "view" }
                    checked={ PRMT_DATA_SIST.includes(record.keySist)}
                    onChange={ (e) => onSeleSistPerf( record.keySist, "", e.target.checked, PRMT_TIPO_SIST, 1 ) }
                />
            ),
        },
        Table.EXPAND_COLUMN
    ];
       
    useEffect(() => {
        if( tipoSoli === "altaPerf" && action === "creaSoli"){
            if(!LIST_SIRO_SIN_isLoading){
                onSetDataSist( LIST_SIRO_SIN, PRMT_TIPO_SIST )
            }
        }
        if( (tipoSoli === "modiPerf" || tipoSoli === "bajaPerf" || tipoSoli === "view" ) && action === "creaSoli" || (tipoSoli === "view" && action === "perfDeta") ){
            if(!LIST_SIRO_SIN_isLoading){
                onSetDataSist( LIST_SIRO_SIN, PRMT_TIPO_SIST )
                if(!LIST_ACCE_PERF_isLoading){                    
                    if( PRMT_TIPO_SIST === 1 ){
                        setDataSistEdit( getPerfSistRole(SIST_DOMI_PERF), PRMT_TIPO_SIST )
                    }
                    if( PRMT_TIPO_SIST === 2 ){
                        setDataSistEdit( getPerfSistRole(SIST_INTE_PERF), PRMT_TIPO_SIST )
                    }
                    if( PRMT_TIPO_SIST === 3 ){
                        setDataSistEdit( getPerfSistRole(SIST_EXTE_PERF), PRMT_TIPO_SIST )
                    }
                    if( PRMT_TIPO_SIST === 4 ){
                        setDataSistEdit( getPerfSistRole(SIST_REDE_PERF), PRMT_TIPO_SIST )
                    }
                }
            }
        }
    }, [LIST_SIRO_SIN, tipoSoli, action, SIST_DOMI_PERF, SIST_INTE_PERF, SIST_EXTE_PERF, SIST_REDE_PERF])

    useEffect(() => {
        if( action === "editSoli" || action === "infoSoli" || action === "detaSoli" ){
            onSetDataSist( LIST_SIRO_SIN, PRMT_TIPO_SIST )
            if(!LIST_SIRO_SIN_isLoading){
                if( dataSoliPerf ){
                    const {  sistemasDominio, sistemasIntegrados, sistemasExternos, sistemasRed  } = dataSoliPerf
                    if( PRMT_TIPO_SIST === 1 ){
                        const sist1 = getSistEdit( sistemasDominio )
                        setDataSistEdit(sist1, PRMT_TIPO_SIST);
                    }
                    if( PRMT_TIPO_SIST === 2 ){
                        let sist2: string[] = [];
                        if( action === "infoSoli" || action === "detaSoli" ){
                            sist2 = getSistEdit( sistemasIntegrados.filter( it => ![3, 4, 17].includes(it.codigoSistema) ) )
                        }else{
                            sist2 = getSistEdit( sistemasIntegrados.filter( it => ![3, 4, 17].includes(it.codigoSistema) ) )
                        }
                        setDataSistEdit(sist2, PRMT_TIPO_SIST);
                    }
                    if( PRMT_TIPO_SIST === 3 ){
                        const sist3 = getSistEdit( sistemasExternos )
                        setDataSistEdit(sist3, PRMT_TIPO_SIST);
                    }
                    if( PRMT_TIPO_SIST === 4 ){
                        const sist4 = getSistEdit( sistemasRed )
                        setDataSistEdit(sist4, PRMT_TIPO_SIST);
                    }
                }
            }
        }
    }, [LIST_SIRO_SIN, action, dataSoliPerf])
    

    return (
        <RnvLoading rnv_Loading={LIST_SIRO_SIN_isLoading || LIST_ACCE_PERF_isLoading}>
            <Flex vertical gap={15}>
                {
                    action === "infoSoli" || action === "detaSoli" || ( action === "creaSoli" && tipoSoli === "view" ) || (action === "perfDeta" && tipoSoli === "view")
                    ? null
                    : 
                    <div>
                        <Button 
                            className="rnv_btp_dft" 
                            size="small" 
                            icon={ <Icon path={ PRMT_DATA_SIST.length == 0 ? mdiPlaylistCheck : mdiFormatListCheckbox } size={.8} /> } 
                            onClick={ () => onSeleSistPerf( "", "", false, PRMT_TIPO_SIST, 0 ) }
                            
                        > { PRMT_DATA_SIST.length == 0 ? "Selecionar todos" : "Deseleccionar todos"} </Button>
                    </div>
                }
                
                    <Table 
                        columns={colums} 
                        dataSource={ 
                            action == "creaSoli" ? LIST_SIRO_SIN.filter( it => it.estadoSistema !== 9 ) : 
                            action == "detaSoli" || action == "infoSoli" || tipoSoli === "bajaPerf" ? 
                            LIST_SIRO_SIN.filter( it => PRMT_DATA_SIST.includes(it.keySist)) : 
                            action === "editSoli" ? LIST_SIRO_SIN.filter( it => it.estadoSistema !== 9 ) : LIST_SIRO_SIN.filter( it => it.estadoSistema !== 9 ) 
                        } 
                        rowKey={"keySist"}
                        bordered
                        style={{ width: '100%' }}
                        size="small"
                        showSorterTooltip={ false }
                        scroll={{ x: 'max-content' }}
                        pagination={ { pageSize: 10 } }
                        expandable={{
                            expandedRowRender: ( record ) => <TableRole PRMT_DATA_SIST={PRMT_DATA_SIST} PRMT_SIST_DAD={record} PRMT_TIPO_SIST={PRMT_TIPO_SIST}/>,
                            expandIcon: ({ expanded, onExpand, record }) => (
                                expanded    
                                ? ( <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiMinusCircle} size={.8} /> } onClick={e => onExpand(record, e)} /> )
                                : ( <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiPlusCircle} size={.8} /> } onClick={e => onExpand(record, e)} /> )
                            )
                        }}
                    />
            </Flex>
        </RnvLoading>
    )
}
