import { Badge, Button, Card, Col, DatePicker, Flex, Form, InputNumber, Row, Select, Space, Table, TableColumnsType, Tag } from "antd"
import { RnvBox, RnvLoading } from "../../../01.dynasty/components/UI/templates"
import Icon from "@mdi/react"
import { mdiBadgeAccountOutline, mdiFileDocumentPlus, mdiHelp, mdiMinusCircle, mdiPlusCircle, mdiReload, mdiWhiteBalanceSunny } from "@mdi/js"
import { useSinfConc } from "../../../01.dynasty/hooks/03.Gtwy";
import { useListSoliPerf } from "../../hooks";
import { I_DATA_CARG, I_DATA_PERF_APRO, I_Pagi_Busq } from "../../interfaces/I_SINPRUS02";
import { useSearchColumn } from "../../../01.dynasty/hooks/00.Dyna";
import { TablePerf, TableSoliPerf } from "../../components/molecules";
import { RnvModals } from "../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/RnvModals";
import { useContext, useEffect, useState } from "react";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";
import "./ListSoliPerfView.scss"

const { RangePicker } = DatePicker;
const dateFormat = 'DD/MM/YYYY';

export const ListSoliPerfView = () => {
    const { EventSINPRUS02: { onNavigateView, setDataCarg } } = useContext(AppRnvContext);
    const { LIST_CONC_SIN, LIST_CONC_SIN_RNV_isError, LIST_CONC_SIN_RNV_isLoading } = useSinfConc({ PRMT_CODI_PREF: 5, PRMT_CODI_CORR: 0, PRMT_KEY_QUERY: "KEY_CONC_SIN_ESTA_SOLI_PERF" })
    const { FORM_SOPE_FILT, SOLI_PERF_EJEC, SOLI_PERF_SOLI, REGLA_COMI_AUTO, SOPE_SIN_LIST, SOPE_SIN_LIST_isLoading, FILT_SOPE_FORM, FILT_SOPE_LIST, FILT_SOPE_RESET } = useListSoliPerf();
    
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
    const [paginacion] = useState<I_Pagi_Busq>({
        page: 1,
        pageSize: 10,
    });
    
    const columns: TableColumnsType<I_DATA_CARG> = [
        {
            title: 'Código',
            dataIndex: 'codigoCargo',
            key: 'codigoCargo',
            width: '10%',
            sortDirections: ['ascend', 'descend'],
            // fixed: 'left',
            sorter: (a, b) => a.codigoCargo - b.codigoCargo,
            ...useSearchColumn<I_DATA_CARG>({ dataIndex: 'codigoCargo' }),
        },
        {
            title: 'Nombre',
            dataIndex: 'nombreCargo',
            key: 'nombreCargo',
            width: '30%',
            ellipsis: true,
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.nombreCargo.localeCompare(b.nombreCargo),
            ...useSearchColumn<I_DATA_CARG>({ dataIndex: 'nombreCargo' }),
        },
        {
            title: 'Tipo',
            dataIndex: 'tipoCargo',
            key: 'tipoCargo',
            width: '10%',
            ellipsis: true,
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.tipoCargo.localeCompare(b.tipoCargo),
            ...useSearchColumn<I_DATA_CARG>({ dataIndex: 'tipoCargo' }),
        },
        {
            title: 'Nivel',
            dataIndex: 'nivelCargo',
            key: 'nivelCargo',
            width: '30%',
            ellipsis: true,
            sortDirections: ['ascend', 'descend'],
            sorter: (a, b) => a.nivelCargo.localeCompare(b.nivelCargo),
            ...useSearchColumn<I_DATA_CARG>({ dataIndex: 'nivelCargo' }),
        },
        {
            title: 'Solicitudes',
            dataIndex: 'solicitudes',
            key: 'solicitudes',
            width: '10%',
            render: (_: JSX.Element, record: I_DATA_CARG) => (
                <>
                    <Tag bordered color={record.solicitudPerfil.length == 0 ? "blue" : "success"}>
                        {record.solicitudPerfil.length == 0 ? "Sin Solicitudes" : `${record.solicitudPerfil.length} Solicitudes`}
                    </Tag>
                </>
            ),
        },
        {
            title: 'Perfiles',
            dataIndex: 'perfiles',
            key: 'perfiles',
            width: '5%',
            render: (_: JSX.Element, record: I_DATA_CARG) => (
                <Badge style={{ backgroundColor: '#ff9d1b' }} size="small" count={record.perfiles.length} offset={[5, 5]}
                    onClick={() => { setStateModalPerf(true); setListPerf(record.perfiles); setPerfMaest(record); }}>
                    
                   <Button type="primary" className="rnv_btt_dft"  icon={<Icon path={mdiBadgeAccountOutline} size={1} />} size="small" />
                {/* <Button
                    
                    className="rnv_btt_dft"
                    icon={<Icon path={mdiBadgeAccountOutline} size={0.8} />}
                    onClick={() => { setStateModalPerf(true); setListPerf(record.perfiles); setPerfMaest(record); }}
                >
                    <p>{record.perfiles.length}</p>
                </Button> */}
                    </Badge>
            ),
        },
        {
            title: 'Acción',
            dataIndex: 'acciones',
            key: 'acciones',
            width: '5%',
            // fixed: 'right',
            hidden: SOLI_PERF_SOLI === 0,
            render: (_: JSX.Element, record: I_DATA_CARG) => (
                <Flex align="center" justify="center">
                    <Button
                        title="Añadir solicitud de perfil"
                        className="rnv_btt_dft"
                        icon={<Icon path={mdiFileDocumentPlus} size={0.8} />}
                        onClick={() => { onNavigateView(1, 'creaSoli', 'altaPerf'); setDataCarg(record); }}
                    />
                </Flex>
            ),
        },
        Table.EXPAND_COLUMN,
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
        <RnvLoading rnv_Loading={ SOPE_SIN_LIST_isLoading } >
            <Flex vertical justify="center" align="flex-start" gap={15} className="animate__animated animate__fadeInLeftBig" >
                <RnvBox>
                    <div className="rnv_last_child_rnv_box">
                        <Button className="rnv_btt_dft" icon={ <Icon path={mdiHelp} size={.8} /> }/>
                        <Button className="rnv_btt_dft" icon={ <Icon path={mdiWhiteBalanceSunny} size={.8} /> }/>
                    </div>
                </RnvBox>
                
                    <Card 
                        size="small"
                        styles={{ body: { padding: '8px 8px' } }}
                        className="rnv_card_scroll" 
                        style={{ minHeight: '550px', width: '100%' }}
                        title={
                            <Form
                                form={FORM_SOPE_FILT}
                                onFinish={FILT_SOPE_FORM}
                            >
                                <Row align="middle" gutter={[12, 8]} justify="start">
                                    <Col xs={24} sm={12} md={12} lg={6}>
                                        <Form.Item
                                            label="Estado"
                                            labelCol={{ span: 8 }}
                                            wrapperCol={{ span: 16 }}
                                            name="FS_ESTA_SOLI"
                                            className="rnv-input"
                                            style={{ marginBottom: 0 }}
                                        >
                                            <Select
                                                style={{ width: "100%" }}
                                                size="small"
                                                title="Estado de solicitud"
                                                placeholder="Estado de solicitud"
                                                loading={LIST_CONC_SIN_RNV_isLoading}
                                                status={LIST_CONC_SIN_RNV_isError ? "error" : undefined}
                                            >
                                                {LIST_CONC_SIN.map((item, index) => (
                                                    <Select.Option key={index} value={item.conCampConcCorrConc}>
                                                        {item.conCampConcCorrConc == 0 ? "TODOS" : item.conCampConcDescConc}
                                                    </Select.Option>
                                                ))}
                                            </Select>
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} sm={12} md={12} lg={6}>
                                        <Form.Item
                                            label="Nro. Solicitud"
                                            labelCol={{ span: 10 }}
                                            wrapperCol={{ span: 14 }}
                                            name="FI_NUME_SOLI"
                                            className="rnv-input"
                                            style={{ marginBottom: 0 }}
                                        >
                                            <InputNumber
                                                style={{ width: "100%" }}
                                                size="small"
                                                min={1}
                                                placeholder="Nro de Solicitud"
                                            />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} sm={16} md={16} lg={7}>
                                        <Form.Item
                                            label="F. Registro"
                                            labelCol={{ span: 8 }}
                                            wrapperCol={{ span: 16 }}
                                            name="FD_RANG_SOLI"
                                            // initialValue={[dayjs().subtract(1, "month"), dayjs()]}
                                            // className="rnv-input rnv-center-picker"
                                            style={{ marginBottom: 0, width:'100%' }}
                                        >
                                            <RangePicker
                                                style={{ width: "100%" }}
                                                size="small"
                                                className="rnv-input rnv-center-picker"
                                                placeholder={["Fecha Inicial", "Fecha Final"]}
                                                format={dateFormat}
                                            />
                                        </Form.Item>
                                    </Col>

                                    <Col xs={24} sm={8} md={8} lg={5}>
                                        <Form.Item className="rnv-input" style={{ marginBottom: 0 }}>
                                            <Flex justify="flex-end">
                                                <Space.Compact>
                                                    {/* <Button
                                                        className="rnv_btp_dft"
                                                        icon={<Icon path={mdiDotsHorizontal} size={0.6} />}
                                                        size="small"
                                                    /> */}
                                                    <Button
                                                        className="rnv_btp_dft"
                                                        htmlType="button"
                                                        icon={<Icon path={mdiReload} size={0.6} />}
                                                        size="small"
                                                        onClick={FILT_SOPE_RESET}
                                                    />
                                                    <Button className="rnv_btp_dft" htmlType="submit" size="small">
                                                        Listar
                                                    </Button>
                                                </Space.Compact>
                                            </Flex>
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form>
                        }>
                        <Flex vertical justify="center" gap={8}>
                            <Table
                                size="small"
                                columns={columns}
                                dataSource={SOPE_SIN_LIST}
                                rowKey="codigoCargo"
                                bordered
                                className="rnv-table-pagination"
                                style={{ width: "100%" }}
                                scroll={{ x: "max-content" }}
                                showSorterTooltip={false}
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
                        </Flex>
                    </Card>
            </Flex>
            <RnvModals centered width={1000} title="Lista de Perfiles" open={StateModalPerf} destroyOnClose rnv_onCanc={ () => setStateModalPerf(false) } rnv_typeEventModap="rnv_inf" >
                <TablePerf PerfData={ListPerf} PerfMaest={PerfMaest} SOLI_PERF_SOLI={SOLI_PERF_SOLI} SOLI_PERF_EJEC={SOLI_PERF_EJEC} />
            </RnvModals>
        </RnvLoading>

        </>
    )
}
