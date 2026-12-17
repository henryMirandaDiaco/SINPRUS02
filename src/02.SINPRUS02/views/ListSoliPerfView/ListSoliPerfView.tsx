import { Button, Card, Col, DatePicker, Flex, Form, InputNumber, Row, Select, Space, Table, TableColumnsType, Tag } from "antd"
import { RnvBox, RnvLoading } from "../../../01.dynasty/components/UI/templates"
import Icon from "@mdi/react"
import { mdiBadgeAccountOutline, mdiDotsHorizontal, mdiFileDocumentPlus, mdiHelp, mdiMinusCircle, mdiPlusCircle, mdiReload, mdiWhiteBalanceSunny } from "@mdi/js"
import dayjs from "dayjs";
import { useSinfConc } from "../../../01.dynasty/hooks/03.Gtwy";
import { useListSoliPerf } from "../../hooks";
import { I_DATA_CARG, I_DATA_PERF_APRO } from "../../interfaces/I_SINPRUS02";
import { useSearchColumn } from "../../../01.dynasty/hooks/00.Dyna";
import { TablePerf, TableSoliPerf } from "../../components/molecules";
import { RnvModals } from "../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/RnvModals";
import { useContext, useEffect, useState } from "react";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";

const { RangePicker } = DatePicker;
const dateFormat = 'DD/MM/YYYY';

export const ListSoliPerfView = () => {

    const { EventSINPRUS02: { onNavigateView, setDataCarg } } = useContext(AppRnvContext);
    const { LIST_CONC_SIN, LIST_CONC_SIN_RNV_isError, LIST_CONC_SIN_RNV_isLoading } = useSinfConc({ PRMT_CODI_PREF: 5, PRMT_CODI_CORR: 0, PRMT_KEY_QUERY: "KEY_CONC_SIN_ESTA_SOLI_PERF" })
    const { FORM_SOPE_FILT, SOLI_PERF_EJEC, SOLI_PERF_SOLI, REGLA_COMI_AUTO, SOPE_SIN_LIST, SOPE_SIN_LIST_isLoading, FILT_SOPE_FORM } = useListSoliPerf();
    
    const [ ListPerf, setListPerf ] = useState<I_DATA_PERF_APRO[]>([])
    const [ StateModalPerf, setStateModalPerf ] = useState(false)
    const [ PerfMaest, setPerfMaest ] = useState<I_DATA_CARG>({
        codigoCargo: 0,
        nombreCargo: "",
        tipoCargo: "",
        nivelCargo: "",
        cargoSupervisor: [],
        solicitudPerfil: [],
        perfiles: []
    })
    const [paginaActual, setPaginaActual] = useState<number>(1);
    const [tamanioPagina, setTamanioPagina] = useState<number>(10);

    console.log({onNavigateView, setDataCarg});
    

    const columns: TableColumnsType<I_DATA_CARG> = [
        {
            title: 'Cod. Cargo',
            dataIndex: 'codigoCargo',
            sortDirections: ['ascend', 'descend'],
            width: 130, 
            fixed: 'left',
            sorter: (a, b) => a.codigoCargo - b.codigoCargo,
            ...useSearchColumn<I_DATA_CARG>( { dataIndex: 'codigoCargo' } )
        },
        {
            title: 'Nombre de Cargo',
            dataIndex: 'nombreCargo',
            sortDirections: ['ascend', 'descend'],
            width: 450, 
            sorter: (a, b) => a.nombreCargo.localeCompare(b.nombreCargo),
            ...useSearchColumn<I_DATA_CARG>( { dataIndex: 'nombreCargo' } )
        },
        {
            title: 'Tipo de Cargo',
            dataIndex: 'tipoCargo',
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.tipoCargo.localeCompare(b.tipoCargo),
            ...useSearchColumn<I_DATA_CARG>( { dataIndex: 'tipoCargo' } )
        },
        {
            title: 'Nivel de Cargo',
            dataIndex: 'nivelCargo',
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.nivelCargo.localeCompare(b.nivelCargo),
            ...useSearchColumn<I_DATA_CARG>( { dataIndex: 'nivelCargo' } )
        },
        {
            title: 'Solicitudes',
            dataIndex: 'solicitudes',
            render: (_: JSX.Element, record: I_DATA_CARG) => (
                <Tag bordered color={ record.solicitudPerfil.length == 0 ? "blue" : "success" }>{ record.solicitudPerfil.length == 0 ? "Sin Solicitudes" : `${record.solicitudPerfil.length} Solicitudes` }</Tag>
            )
        },
        {
            title: 'Perfiles',
            dataIndex: 'perfiles',
            render: (_: JSX.Element, record: I_DATA_CARG) => (
                <>
                    <Button 
                        className="rnv_btt_dft" 
                        icon={ <Icon path={mdiBadgeAccountOutline} size={.8} /> } 
                        onClick={ () => { setStateModalPerf(true), setListPerf(record.perfiles), setPerfMaest(record) }} 
                    >
                        <p>{ record.perfiles.length }</p>
                    </Button>
                </>
            )
        },
        {
            title: 'Acciones',
            dataIndex: 'acciones',
            fixed: 'right',
            hidden: ( 
                SOLI_PERF_SOLI === 0 && SOLI_PERF_EJEC === 0 ? true : 
                SOLI_PERF_SOLI === 1 && SOLI_PERF_EJEC === 0 ? false : 
                SOLI_PERF_SOLI === 0 && SOLI_PERF_EJEC === 1 ? true : 
                SOLI_PERF_SOLI === 1 && SOLI_PERF_EJEC === 1 ? false : false ),
            render: ( _: JSX.Element, record: I_DATA_CARG ) => (
                <Flex align="center" justify="center">
                    <Button className="rnv_btt_dft" icon={ <Icon path={mdiFileDocumentPlus} size={.8} /> } onClick={ () => { onNavigateView(1, 'creaSoli', 'altaPerf'), setDataCarg(record) } } />    
                </Flex>   
            )
        },
        Table.EXPAND_COLUMN
    ];

    useEffect(() => {
        if(!LIST_CONC_SIN_RNV_isLoading){
            FORM_SOPE_FILT.setFieldsValue({
                FS_ESTA_SOLI: 0
            })
        }
    }, [ LIST_CONC_SIN_RNV_isLoading ])
    

    return (
        <>
            <Flex vertical justify="center" align="flex-start" gap={15} className="animate__animated animate__fadeInLeftBig" >
                <RnvBox>
                    <div className="rnv_last_child_rnv_box">
                        <Button className="rnv_btt_dft" icon={ <Icon path={mdiHelp} size={.8} /> }/>
                        <Button className="rnv_btt_dft" icon={ <Icon path={mdiWhiteBalanceSunny} size={.8} /> }/>
                    </div>
                </RnvBox>
                    <Card 
                        styles={{ body: { padding: '8px 8px' } }}
                        className="rnv_card_scroll" 
                        style={{ minHeight: '550px', width: '100%' }}
                        title={
                            <Form
                                form={FORM_SOPE_FILT}
                                onFinish={FILT_SOPE_FORM}
                            >
                                <Row align={"top"} gutter={[8, 8]} style={{padding: '8px'}} justify='center'>
                                    <Col xs={24} sm={24} md={12} lg={6}>
                                        <Form.Item 
                                            label="Estado" 
                                            name={"FS_ESTA_SOLI"} 
                                            className="rnv-input">
                                            <Select
                                                style={{ width: '100%' }}
                                                size="small"
                                                title="Estado de solicitud"
                                                placeholder="Estado de solicitud"
                                                loading={ LIST_CONC_SIN_RNV_isLoading }
                                                status={ LIST_CONC_SIN_RNV_isError ? "error" : "" }
                                            >
                                                {
                                                    LIST_CONC_SIN.map( ( item, index ) => (
                                                        item.conCampConcCorrConc == 0 
                                                        ? <Select.Option key={index} value={item.conCampConcCorrConc}>TODOS</Select.Option>
                                                        : <Select.Option key={index} value={item.conCampConcCorrConc}>{item.conCampConcDescConc}</Select.Option>
                                                    ))
                                                }
                                            </Select>
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} sm={24} md={12} lg={6}>
                                        <Form.Item label="Numero de Solicitud" name={"FI_NUME_SOLI"} className="rnv-input">
                                            <InputNumber style={{ width: '100%' }} size="small" min={1} placeholder="Nro de Solicitud" />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} sm={24} md={18} lg={6}>
                                        <Form.Item label="Fecha Ini. - Fin." name={"FD_RANG_SOLI"} initialValue={[ dayjs(), dayjs() ]} className="rnv-input">
                                            <RangePicker 
                                                style={{ width: '100%' }}
                                                size="small"
                                                placeholder={[ "Fecha Incial", "Fecha Final" ]}
                                                format={dateFormat}
                                            />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} sm={24} md={3} lg={2}>
                                        <Form.Item className="rnv-input">
                                            <Space.Compact style={{justifyItems:'end', justifyContent: 'flex-end', alignItems:'end'}}>
                                                <Button className="rnv_btp_dft" icon={<Icon path={mdiDotsHorizontal} size={0.6} />} size="small" />
                                                <Button className="rnv_btp_dft" htmlType="reset" icon={<Icon path={mdiReload} size={0.6} />} size="small" />
                                                <Button className="rnv_btp_dft" htmlType="submit" size="small">Listar</Button>
                                            </Space.Compact>
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form>
                        }>
                        <Flex vertical justify="center" gap={8}>
                            <RnvLoading rnv_Loading={ SOPE_SIN_LIST_isLoading }>
                                <Table
                                    columns={columns}
                                    dataSource={SOPE_SIN_LIST}
                                    rowKey="codigoCargo"
                                    bordered
                                    style={{ width: '100%' }}
                                    scroll={{ x: 'max-content' }}
                                    showSorterTooltip={false}
                                    pagination={{
                                        current: paginaActual,
                                        pageSize: tamanioPagina,
                                        showTotal: (total, range) =>
                                        `Página ${paginaActual} | Mostrando ${range[0]}-${range[1]} de ${total}`,
                                    }}
                                    onChange={(pagination) => {
                                        setPaginaActual(pagination.current || 1);
                                        setTamanioPagina(pagination.pageSize || 10);
                                        console.log("Página actual:", pagination.current);
                                    }}
                                    expandable={{
                                        expandedRowRender: (record) => (
                                        <TableSoliPerf
                                            key={record.codigoCargo}
                                            PerfSoliDad={record}
                                            REGLA_COMI_AUTO={REGLA_COMI_AUTO}
                                        />
                                        ),
                                        expandIcon: ({ expanded, onExpand, record }) =>
                                        expanded ? (
                                            <Button
                                            className="rnv_btt_dft"
                                            size="small"
                                            icon={<Icon path={mdiMinusCircle} size={0.8} />}
                                            onClick={(e) => onExpand(record, e)}
                                            />
                                        ) : (
                                            <Button
                                            className="rnv_btt_dft"
                                            size="small"
                                            icon={<Icon path={mdiPlusCircle} size={0.8} />}
                                            onClick={(e) => onExpand(record, e)}
                                            />
                                        ),
                                    }}
                                />
                            </RnvLoading>
                        </Flex>
                    </Card>
            </Flex>
            <RnvModals centered width={1000} title="Lista de Perfiles" open={StateModalPerf} destroyOnClose rnv_onCanc={ () => setStateModalPerf(false) } rnv_typeEventModap="rnv_inf" >
                <TablePerf PerfData={ListPerf} PerfMaest={PerfMaest} SOLI_PERF_SOLI={SOLI_PERF_SOLI} SOLI_PERF_EJEC={SOLI_PERF_EJEC} />
            </RnvModals>
        </>
    )
}
