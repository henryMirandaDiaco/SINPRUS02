import { Button, Checkbox, Table, TableColumnsType } from "antd";
import { I_DATA_MODU, I_DATA_SUBM } from "../../../interfaces/I_SINPRUS02";
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna";
import { FC, useContext } from "react";
import { TableProg } from "../TableProg/TableProg";
import Icon from "@mdi/react";
import { mdiMinusCircle, mdiPlusCircle } from "@mdi/js";
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";

interface I_TableSubm {
    PRMT_MODU_ACCE: I_DATA_MODU;
    PRMT_DATA_ACCE: string[];
    PRMT_TIPO_SIST: number;
    PRMT_NULL_PERF: boolean;
    // COPY_PERF_NO_EXIS_RNV: boolean;
    // ACCE_MODI_EXIT_SOPE: boolean;
}

export const TableSubm:FC<I_TableSubm> = ( { PRMT_MODU_ACCE, PRMT_DATA_ACCE, PRMT_TIPO_SIST, PRMT_NULL_PERF } ) => {

    const { StateSINPRUS02: { action, tipoSoli }, EventSINPRUS02: { onSeleAccePerf } } = useContext(AppRnvContext)
    const columns1: TableColumnsType<I_DATA_SUBM> = [
        { 
            title: 'Código', 
            dataIndex: 'codigoSubmodulo', 
            key: 'codigoSubmodulo' ,
            // fixed: 'left',
            width: '10%',
            sorter: (a , b) => a.codigoSubmodulo - b.codigoSubmodulo,
            ...useSearchColumn<I_DATA_SUBM>( { dataIndex: 'codigoSubmodulo' } )
        },
        { 
            title: 'Descripción', 
            dataIndex: 'descripcionSubmodulo', 
            key: 'descripcionSubmodulo',
            width: '80%',
            sorter: (a , b) => a.descripcionSubmodulo.localeCompare(b.descripcionSubmodulo),
            ...useSearchColumn<I_DATA_SUBM>( { dataIndex: 'descripcionSubmodulo' } )
        },
        {
            title: 'Accion',
            dataIndex: 'accion',
            // fixed: 'right',
            width: '10%',
            render: ( _ , recordSubm ) => (
                <Checkbox
                    disabled={ PRMT_NULL_PERF || action === "infoSoli" || action === "detaSoli" || tipoSoli === "bajaPerf" || tipoSoli === "view" }
                    checked={ PRMT_DATA_ACCE.includes(recordSubm.keySubm) }
                    onChange={ e => onSeleAccePerf( recordSubm.keyModu, recordSubm.keySubm, "", e.target.checked, PRMT_TIPO_SIST, 2 ) }
                />
            ),
        },
        Table.EXPAND_COLUMN
    ];
    return (
        <>
            {
                PRMT_MODU_ACCE.submodulos.length === 0 ? <p>Sin informacion de Submodulos</p> :
                <Table
                    columns={columns1}
                    dataSource={ action === "creaSoli" ? PRMT_MODU_ACCE.submodulos : action == "detaSoli" || action == "infoSoli" || tipoSoli === "bajaPerf" ? PRMT_MODU_ACCE.submodulos.filter( it => PRMT_DATA_ACCE.includes(it.keySubm) ) : PRMT_MODU_ACCE.submodulos}
                    bordered
                    size="small"
                    style={{ width: '100%' }}
                    showSorterTooltip={ false }
                    pagination={ { pageSize: 5 } }
                    // scroll={{ x: 'max-content' }}
                    rowKey={"keySubm"}
                    expandable={{
                        expandedRowRender: ( record ) => <TableProg PRMT_SUBM_ACCE={record} PRMT_DATA_ACCE={PRMT_DATA_ACCE} PRMT_TIPO_SIST={PRMT_TIPO_SIST} PRMT_NULL_PERF={PRMT_NULL_PERF} />,
                        expandIcon: ({ expanded, onExpand, record }) =>
                            expanded    
                            ? ( <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiMinusCircle} size={.8} /> } onClick={e => onExpand(record, e)} />)
                            : ( <Button className="rnv_btt_dft" size="small" icon={ <Icon path={mdiPlusCircle} size={.8} /> } onClick={e => onExpand(record, e)} />)
                    }}
                />
            }
        </>
    )
}
