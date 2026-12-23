import { FC, useContext } from "react"
import { I_DATA_ROLE, I_DATA_SIST } from "../../../interfaces/I_SINPRUS02"
import { Checkbox, Table, TableColumnsType } from "antd"
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna"
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";

interface I_TableRole {
    PRMT_SIST_DAD: I_DATA_SIST;
    PRMT_DATA_SIST: string[];
    PRMT_TIPO_SIST: number;
}

export const TableRole:FC<I_TableRole> = ( { PRMT_SIST_DAD, PRMT_DATA_SIST, PRMT_TIPO_SIST } ) => {

    const { StateSINPRUS02: { action, tipoSoli }, EventSINPRUS02: { onSeleSistPerf } } = useContext(AppRnvContext)
    const { roles, codigoSistema } = PRMT_SIST_DAD;

    const columns2: TableColumnsType<I_DATA_ROLE> = [
        {
            key: "keySist",
            title: 'Codigo de Rol',
            dataIndex: 'codigoRol',
            // fixed: 'left',
            width: "20%",
            sorter: (a , b) => a.codigoRol - b.codigoRol,
            ...useSearchColumn<I_DATA_ROLE>( { dataIndex: 'codigoRol' } )
        },
        {
            title: 'Descripcion del Rol',
            dataIndex: 'descripcionRol',
            width: "68%",
            sorter: (a , b) => a.descripcionRol.localeCompare(b.descripcionRol),
            ...useSearchColumn<I_DATA_ROLE>( { dataIndex: 'descripcionRol' } )
        },
        {
            title: 'Accion',
            key: 'accion',
            width: "12%",
            // fixed: 'right',
            render: (_: JSX.Element, record: I_DATA_ROLE) => (
              <Checkbox
                disabled={ action === "infoSoli"  || action === "detaSoli" || tipoSoli === "bajaPerf" || tipoSoli === "view" }
                checked={ PRMT_DATA_SIST.includes(record.keyRole)}
                onChange={ (e) => onSeleSistPerf( record.keySist, record.keyRole, e.target.checked, PRMT_TIPO_SIST, 2 ) }
              />
            ),
        },
    ]

    return (
        <>
            {
                PRMT_SIST_DAD.roles.length == 0 
                ? <p>No se tiene roles para el tipo de sistema seleccionado.</p>
                : <Table 
                    key={codigoSistema}
                    columns={columns2}
                    size="small"
                    style={{ width: '100%' }}
                    dataSource={ action === "infoSoli" || action === "detaSoli" || tipoSoli === "bajaPerf" ? roles.filter( it => PRMT_DATA_SIST.includes( it.keyRole ) ) : roles  }
                    pagination={ { pageSize: 5 } }
                    scroll={{ x: 'max-content' }}
                    rowKey={"keyRole"}
                />
            }
        </>
    )
}
