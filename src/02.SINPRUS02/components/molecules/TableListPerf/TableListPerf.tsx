import { useListPerf } from "../../../hooks"
import { RnvLoading } from "../../../../01.dynasty/components/UI/templates"
import { Table, TableColumnsType } from "antd"
import { I_Perf } from "../../../interfaces/I_SINPRUS02"
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna"

export const TableListPerf = () => {

    const { LIST_SIN_PERF, LIST_SIN_PERF_isLoading } = useListPerf( { PRMT_KEYQ_LIST_PERF: "KEY_GET_LIST_PERF_ALT", PRMT_CODI_PERF: 0 } )

    const columns: TableColumnsType<I_Perf> = [
        { 
            title: 'Codigo Perfil', 
            dataIndex: 'codigoPerfil', 
            key: 'codigoPerfil',
            sorter: (a , b) => a.codigoPerfil - b.codigoPerfil,
            ...useSearchColumn( { dataIndex: 'codigoPerfil' } )
        },
        { 
            title: 'Perfil', 
            dataIndex: 'nombrePerfil', 
            key: 'nombrePerfil',
            sorter: (a , b) => a.nombrePerfil.localeCompare(b.nombrePerfil),
            ...useSearchColumn( { dataIndex: 'nombrePerfil' } )
        },
        { 
            title: 'Descripción', 
            dataIndex: 'descripcionPerfil', 
            key: 'descripcionPerfil',
            sorter: (a , b) => a.descripcionPerfil.localeCompare(b.descripcionPerfil),
            ...useSearchColumn( { dataIndex: 'descripcionPerfil' } )
        },
        { 
            title: 'Fecha de Creacion', 
            dataIndex: 'fechaCreacion', 
            key: 'fechaCreacion',
            sorter: (a , b) => a.fechaCreacion.localeCompare(b.fechaCreacion),
            ...useSearchColumn( { dataIndex: 'fechaCreacion' } )
        },
        { 
            title: 'Fecha de Modificacion', 
            dataIndex: 'fechaUltimaModificacion', 
            key: 'fechaUltimaModificacion',
            sorter: (a , b) => a.fechaUltimaModificacion.localeCompare(b.fechaUltimaModificacion),
            ...useSearchColumn( { dataIndex: 'fechaUltimaModificacion' } )
        }
    ];

    return (
        <>
            <RnvLoading rnv_Loading={LIST_SIN_PERF_isLoading} >
                <Table
                    style={{ width: '100%' }}
                    columns={columns}
                    dataSource={LIST_SIN_PERF}
                    rowKey={"codigoPerfil"}
                />
            </RnvLoading>
        </>
    )
}
