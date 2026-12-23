import { Table, TableColumnsType, Tag } from 'antd'
import { useSearchColumn } from '../../../../01.dynasty/hooks/00.Dyna';
import { I_DATA_CAMB_PERF } from '../../../interfaces/I_SINPRUS02';
import { FC } from 'react';

interface I_TableCambios {
    DATA_SOUR_CAMB_PERF: I_DATA_CAMB_PERF[];
}

export const TableCambios:FC<I_TableCambios> = ( { DATA_SOUR_CAMB_PERF } ) => {
    const columns: TableColumnsType<I_DATA_CAMB_PERF> = [
        { 
            title: 'Sistema', 
            dataIndex: 'sistema', 
            key: 'sistema',
            sorter: (a , b) => a.sistema.localeCompare(b.sistema) ,
            ...useSearchColumn( { dataIndex: 'sistema' } )
        },
        { 
            title: 'Descripcion', 
            dataIndex: 'descripcion', 
            key: 'descripcion',
            sorter: (a , b) => a.descripcion.localeCompare(b.descripcion),
            ...useSearchColumn( { dataIndex: 'descripcion' } )
        },
        { 
            title: 'Accion', 
            dataIndex: 'accion', 
            key: 'accion',
            sorter: (a , b) => a.accion.localeCompare(b.accion),
            ...useSearchColumn( { dataIndex: 'accion' } ),
            render: (_, record) => (
                <Tag color={ record.accion === "ADICION" ? "green" : record.accion === "BAJA" ? "red" : "default"} > { record.accion } </Tag>
            )
        }
    ];
    return (
        <Table
            size='small'
            style={{ width: '100%' }}
            columns={columns}
            dataSource={DATA_SOUR_CAMB_PERF}
            rowKey={"key"}
        />
    )
}
