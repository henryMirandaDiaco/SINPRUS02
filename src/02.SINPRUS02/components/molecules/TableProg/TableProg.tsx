import { FC, useContext } from "react";
import { I_DATA_PROG, I_DATA_SUBM } from "../../../interfaces/I_SINPRUS02";
import { Checkbox, Table, TableColumnsType } from "antd";
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna";
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";

interface I_TableProg {
    PRMT_SUBM_ACCE: I_DATA_SUBM;
    PRMT_DATA_ACCE: string[];
    PRMT_TIPO_SIST: number;
    PRMT_NULL_PERF: boolean;
    // ACCE_MODI_EXIT_SOPE: boolean;
    // COPY_PERF_NO_EXIS_RNV: boolean;
}

export const TableProg:FC<I_TableProg> = ({ PRMT_DATA_ACCE, PRMT_SUBM_ACCE, PRMT_TIPO_SIST, PRMT_NULL_PERF }) => {
    
    const { StateSINPRUS02: { action, tipoSoli }, EventSINPRUS02: { onSeleAccePerf } } = useContext(AppRnvContext)

    const columns2: TableColumnsType<I_DATA_PROG> = [
        { 
            title: 'Código', 
            dataIndex: 'codigoPrograma', 
            key: 'codigoPrograma',
            width: '10%',
            // fixed: 'left', 
            sorter: (a , b) => a.codigoPrograma - b.codigoPrograma,
            ...useSearchColumn<I_DATA_PROG>( { dataIndex: 'codigoPrograma' } )
        },
        { 
            title: 'Descripción', 
            dataIndex: 'descripcionPrograma', 
            key: 'descripcionPrograma',
            width: '80%',
            sorter: (a , b) => a.descripcionPrograma.localeCompare(b.descripcionPrograma),
            ...useSearchColumn<I_DATA_PROG>( { dataIndex: 'descripcionPrograma' } )
        },
        {
            title: 'Accion',
            dataIndex: 'accion',
            width: '10%',
            // fixed: 'right',
            render: ( _ , recordProg ) => (
                <Checkbox
                    disabled={ PRMT_NULL_PERF || action === "infoSoli" || action === "detaSoli" || tipoSoli === "bajaPerf" || tipoSoli === "view" }
                    checked={ PRMT_DATA_ACCE.includes(recordProg.keyProg) }
                    onChange={ e => onSeleAccePerf( recordProg.keyModu, recordProg.keySubm, recordProg.keyProg, e.target.checked, PRMT_TIPO_SIST, 3 ) }
                />
            ),
        },
    ];
    
    return (
        <>
        {
            PRMT_SUBM_ACCE.programas.length == 0 ? <p>No se tiene programas a nivel de submodulos</p>:
            <Table
                columns={columns2}
                dataSource={ action === "creaSoli" ? PRMT_SUBM_ACCE.programas : action == "detaSoli" || action == "infoSoli" || tipoSoli === "bajaPerf" ? PRMT_SUBM_ACCE.programas.filter( it => PRMT_DATA_ACCE.includes(it.keyProg) ) : PRMT_SUBM_ACCE.programas}
                bordered
                size="small"
                scroll={{ x: 'max-content' }}
                style={{ width: '100%' }}
                showSorterTooltip={ false }
                pagination={ { pageSize: 5 } }
                rowKey={"keyProg"}
            />
        }
        </>
    )
}
