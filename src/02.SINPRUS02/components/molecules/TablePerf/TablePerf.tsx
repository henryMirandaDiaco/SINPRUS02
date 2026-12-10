import { FC, useContext } from "react";
import { I_DATA_CARG, I_DATA_PERF_APRO } from "../../../interfaces/I_SINPRUS02"
import { Button, Flex, Table, TableColumnsType } from "antd";
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna";
import Icon from "@mdi/react";
import { mdiDelete, mdiEye, mdiPencil } from "@mdi/js";
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";

interface I_TablePerf {
    PerfData: I_DATA_PERF_APRO[];
    PerfMaest: I_DATA_CARG;
    SOLI_PERF_SOLI: number;
    SOLI_PERF_EJEC: number;
}

export const TablePerf:FC<I_TablePerf> = ( { PerfData, PerfMaest, SOLI_PERF_EJEC, SOLI_PERF_SOLI     } ) => {

    const { EventSINPRUS02: { onNavigateView, setDataCarg, setPerf } } = useContext(AppRnvContext)

    const columns: TableColumnsType<I_DATA_PERF_APRO> = [
        {
            title: 'Cod. Perfil',
            dataIndex: 'codigoPerfil',
            sortDirections: ['ascend', 'descend'],
            fixed: 'left',
            sorter: (a, b) => a.codigoPerfil - b.codigoPerfil,
            ...useSearchColumn<I_DATA_PERF_APRO>( { dataIndex: 'codigoPerfil' } )
        },
        {
            title: 'Nombre de Perfil',
            dataIndex: 'nombrePerfil',
            sortDirections: ['ascend', 'descend'],
            fixed: 'left',
            sorter: (a, b) => a.nombrePerfil.localeCompare(b.nombrePerfil),
            ...useSearchColumn<I_DATA_PERF_APRO>( { dataIndex: 'nombrePerfil' } )
        },
        {
            title: 'Desc. Perfil',
            dataIndex: 'descripcionPerfil',
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.descripcionPerfil.localeCompare(b.descripcionPerfil),
            ...useSearchColumn<I_DATA_PERF_APRO>( { dataIndex: 'descripcionPerfil' } )
        },
        {
            title: 'Propietario',
            dataIndex: 'descripcionCargoPropietario',
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.descripcionCargoPropietario.localeCompare(b.descripcionCargoPropietario),
            ...useSearchColumn<I_DATA_PERF_APRO>( { dataIndex: 'descripcionCargoPropietario' } )
        },
        {
            title: 'Fecha de Creacion',
            dataIndex: 'fechaCreacion',
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.fechaCreacion.localeCompare(b.fechaCreacion),
            ...useSearchColumn<I_DATA_PERF_APRO>( { dataIndex: 'fechaCreacion' } )
        },
        {
            title: 'Fecha de Modificacion',
            dataIndex: 'fechaUltimaModificacion',
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.fechaUltimaModificacion.localeCompare(b.fechaUltimaModificacion),
            ...useSearchColumn<I_DATA_PERF_APRO>( { dataIndex: 'fechaUltimaModificacion' } )
        },
        {
            title: 'Acciones',
            dataIndex: 'acciones',
            fixed: 'right',
            render: ( _ , record ) => (
                <>
                    {
                        SOLI_PERF_SOLI === 0 && SOLI_PERF_EJEC === 0 
                        ?
                            <Button className="rnv_btt_dft" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                onNavigateView( 7, "perfDeta", "view" )
                                setDataCarg(PerfMaest)
                                setPerf(record)
                            }} />
                        : //OCULATA
                        SOLI_PERF_SOLI === 1 && SOLI_PERF_EJEC === 0 
                        ? 
                            <Flex gap={15}>
                                <Button className="rnv_btt_dft" icon={ <Icon path={mdiPencil} size={.8} /> } onClick={ () => { 
                                    onNavigateView( 5, "creaSoli", "modiPerf" )
                                    setDataCarg(PerfMaest)
                                    setPerf(record)
                                }} />
                                <Button className="rnv_btt_dft" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => {
                                    onNavigateView( 6, "creaSoli", "bajaPerf" )
                                    setDataCarg(PerfMaest)
                                    setPerf(record)
                                }} />
                            </Flex>
                        : 
                        SOLI_PERF_SOLI === 0 && SOLI_PERF_EJEC === 1 
                        ?
                            <Button className="rnv_btt_dft" icon={ <Icon path={mdiEye} size={.8} /> } onClick={ () => { 
                                onNavigateView( 7, "perfDeta", "view" )
                                setDataCarg(PerfMaest)
                                setPerf(record)
                            }} />
                        : //OCULATA
                        SOLI_PERF_SOLI === 1 && SOLI_PERF_EJEC === 1 
                        ?
                            <Flex gap={15}>
                                <Button className="rnv_btt_dft" icon={ <Icon path={mdiPencil} size={.8} /> } onClick={ () => { 
                                    onNavigateView( 5, "creaSoli", "modiPerf" )
                                    setDataCarg(PerfMaest)
                                    setPerf(record)
                                }} />
                                <Button className="rnv_btt_dft" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => {
                                    onNavigateView( 6, "creaSoli", "bajaPerf" )
                                    setDataCarg(PerfMaest)
                                    setPerf(record)
                                }} />
                            </Flex>
                        : 
                        <Flex gap={15}>
                            <Button className="rnv_btt_dft" icon={ <Icon path={mdiPencil} size={.8} /> } onClick={ () => { 
                                onNavigateView( 5, "creaSoli", "modiPerf" )
                                setDataCarg(PerfMaest)
                                setPerf(record)
                            }} />
                            <Button className="rnv_btt_dft" icon={ <Icon path={mdiDelete} size={.8} /> } onClick={ () => {
                                onNavigateView( 6, "creaSoli", "bajaPerf" )
                                setDataCarg(PerfMaest)
                                setPerf(record)
                            }} />
                        </Flex>                        
                    }
                </>
            )
        }
    ]

    return (
        <Table
            columns={columns}
            dataSource={PerfData}
            rowKey={"codigoPerfil"}
            scroll={{ x: 'max-content' }}
        />
    )
}
