import { Alert, Button, Card, Carousel, Col, Flex, Form, Input, Radio, Row, Select, Table, TableColumnsType, Tag } from "antd"
import { FC, useContext, useEffect, useRef, useState } from "react"
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";
import { InfoFormPerf } from "../../atoms";
import { useCopiPerfSoli, useListPerf, useListPropPerf } from "../../../hooks";
import { TableAcceInfx } from "../../molecules/TableAcceInfx/TableAcceInfx";
import { TableAcceRnv } from "../../molecules/TableAcceRnv/TableAcceRnv";
import { TableRoleSist } from "../../molecules";
import { RnvModals } from "../../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/RnvModals";
import { RnvLoading } from "../../../../01.dynasty/components/UI/templates";
import { I_Perf } from "../../../interfaces/I_SINPRUS02";
import { useSearchColumn } from "../../../../01.dynasty/hooks/00.Dyna";
import Icon from "@mdi/react";
import { mdiContentPaste, mdiReload, mdiViewCompact } from "@mdi/js";
import { TableCambios } from "../../molecules/TableCambios/TableCambios";
import { fromatDataCamb } from "../../../utils/U_SINPRUS02";

import './FormSoliPerf.scss'
import Title from "antd/es/typography/Title";

interface I_FormSoliPerf {
    formRef01: any;
}

export const FormSoliPerf:FC<I_FormSoliPerf> = ( { formRef01 } ) => {
    
    const { StateSINPRUS02: { action, tipoSoli, dataMaesPerf, dataSoliPerf, accesNtb, accesSai, accesRnv, SistDomi, SistInte, SistExte, SistRede }, EventSINPRUS02: { setTipoSoliPerf, setDataPerf, setCopyPerf, resetAcceSistCopy, setPerfNull, setPerfAddi } } = useContext(AppRnvContext);
    const { PROP_SIN_LIST, PROP_SIN_LIST_isError, PROP_SIN_LIST_isLoading } = useListPropPerf( { PRMT_KEYQ_LIST_SUPE: "KEY_SIN_PROP", PRMT_CODI_CARG: dataMaesPerf ? dataMaesPerf.codigoCargo : 0 } );
    
    const { LIST_SIN_PERF, LIST_SIN_PERF_isLoading } = useListPerf( { PRMT_KEYQ_LIST_PERF: "KEY_GET_LIST_PERF_ALT", PRMT_CODI_PERF: 0 } )
    
    const { SINPRUS02_MUTA_ACCE_PERF_isPending, SINPRUS02_ON_COPY_ACCE, SINPRUS02_ACCE_NTB_PERF_COPY, SINPRUS02_ACCE_SAI_PERF_COPY, SINPRUS02_ACCE_RNV_PERF_COPY } = useCopiPerfSoli()
    const [PerfSele, setPerfSele] = useState<I_Perf | null>(null)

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
    const tabRolesSistema = ['Dominio', 'Integrados', 'Externos', 'Red'];
    const tabAccesosMenu = ['NetBank', 'Sai', 'Renuevo'];

    const [ formSoliPerf ] = Form.useForm();

    const [, setTipoPerfil] = useState<number>(1)

    const [StateModalPerf, setStateModalPerf] = useState<boolean>(false)
    const [StateModalAcci, setStateModalAcci] = useState(false)
    const [, setActiveSlide] = useState(0);
    const [, setActiveSlideSist] = useState(0);

    const carouselSist = useRef<any>(null);  
    const handleGoToSist = (index: number) => {
        if (carouselSist.current) {
            carouselSist.current.goTo(index);
        }
    };
    
    const carouselAcce = useRef<any>(null);  
    const handleGoToAcce = (index: number) => {
        if (carouselAcce.current) {
            carouselAcce.current.goTo(index);
        }
    };

    const esSoloLecturaDetalle =
        tipoSoli === "modiPerf" ||
        action === "infoSoli" ||
        action === "detaSoli" ||
        tipoSoli === "bajaPerf";
    const esModoSoloVista = action === "infoSoli" || action === "detaSoli";
    const mostrarTipoSolicitud =
        action !== "editSoli" && action !== "infoSoli" && action !== "detaSoli";
    const REGEX_PERFIL = /^[a-zA-Z0-9\sñÑ\:\,\.()]+$/;
    const validarCaracteresPerfil = (_: unknown, value?: string) => {
    if (!value || REGEX_PERFIL.test(value)) {
        return Promise.resolve();
    }
    return Promise.reject(new Error("NO SE PERMITEN CARACTERES ESPECIALES."));
    };

    useEffect(() => {
        if( action === "editSoli" || action === "infoSoli" || action === "detaSoli" ){
            if(dataSoliPerf){
                formSoliPerf.setFieldsValue({
                    PRMT_CODI_PROP: dataSoliPerf.cargoPropietario,
                    PRMT_NOMB_SOPE: dataSoliPerf.nombrePerfil,
                    PRMT_DETA_SOPE: dataSoliPerf.descripcionPerfil,
                });
            }
        }
    }, [dataSoliPerf, action])

    useEffect(() => {
        formRef01.current = formSoliPerf
    }, [formRef01])

    const onChangeTabsRoles = (key: string) => {
        handleGoToSist(Number(key))
    };

    const onChangeTabsAccesos = (key: string) => {
        handleGoToAcce(Number(key))
    };

    return (
        <>
            <RnvLoading rnv_Loading={SINPRUS02_MUTA_ACCE_PERF_isPending} >
                <Flex vertical gap={16} align="center" justify="center" style={{paddingBottom:16}}>
                    <div style={{ width: '100%' }} >
                        <Row>
                            <Col xs={24} sm={24} md={24} lg={24}>
                                {
                                    action === "editSoli" || action === "infoSoli" || action === "detaSoli" ? <Alert message={ ` Nro de Solicitud: ${ dataSoliPerf?.numeroSolicitud } - Fecha de Registro: ${ dataSoliPerf?.fechaSolicitud } - Estado: ${ dataSoliPerf?.descripcionEstado } - Observaciones: ${ dataSoliPerf?.observacion ? dataSoliPerf?.observacion : "SIN OBSERVACIONES" }`  } type="warning" showIcon /> : null
                                }
                            </Col>     
                        </Row>
                    </div>
                    <div style={{ width: '100%' }}>
                        <InfoFormPerf DATA_CARG_INFO={ dataMaesPerf }  />
                    </div>

                    <Form
                        form={formSoliPerf}
                        style={{ width: '100%' }}
                    >
                        <Row gutter={[8, 8]} align="stretch">
                            <Col xs={24} sm={24} md={12} lg={12}>
                                <Flex vertical style={{ height: "100%" }}>
                                    {mostrarTipoSolicitud && (
                                        <Form.Item
                                            initialValue={1}
                                            label="Tipo de Soli."
                                            labelCol={{ xs: 24, sm: 4, md: 6, lg: 4 }}
                                            wrapperCol={{ xs: 24, sm: 20, md: 18, lg: 20 }}
                                            name="PRMT_TIPO_PERF"
                                            style={{ marginBottom: 0 }}
                                            rules={[
                                                {
                                                    required: true,
                                                    message: "Por favor seleccione un tipo de solicitud de perfil.",
                                                },
                                            ]}
                                        >
                                            <Select
                                                showSearch
                                                allowClear
                                                size="small"
                                                style={{ width: "100%", margin:0 }}
                                                placeholder="Seleccione un tipo de perfil"
                                                onChange={(value) => {
                                                    setDataPerf(null);
                                                    setTipoSoliPerf(value, action === "creaSoli" ? "creaSoli" : "infoSoli");
                                                    setTipoPerfil(value);
                                                }}
                                                filterOption={(input, option) => {
                                                    const texto = option?.children?.toString().toUpperCase() || "";
                                                    return texto.includes(input.toUpperCase());
                                                }}
                                            >
                                                <Select.Option key={0} value={1}>
                                                    Nuevo Perfil
                                                </Select.Option>
                                            </Select>
                                        </Form.Item>
                                    )}

                                    <Form.Item
                                        label="Propietario"
                                        name="PRMT_CODI_PROP"
                                        // labelAlign="left"
                                        labelCol={{ xs: 24, sm: 4, md: 6, lg: 4 }}
                                        wrapperCol={{ xs: 24, sm: 20, md: 18, lg: 20 }}
                                        style={{ marginBottom: 0 }}
                                        rules={[
                                            {
                                                required: true,
                                                message: "Por favor seleccione un propietario para el perfil.",
                                            },
                                        ]}
                                    >
                                        <Select
                                            size="small"
                                            showSearch
                                            allowClear
                                            style={{ width: "100%" }}
                                            placeholder="Seleccione un propietario"
                                            disabled={esModoSoloVista}
                                            loading={PROP_SIN_LIST_isLoading}
                                            status={PROP_SIN_LIST_isError ? "error" : undefined}
                                            filterOption={(input, option) => {
                                                const texto = option?.children?.toString().toUpperCase() || "";
                                                return texto.includes(input.toUpperCase());
                                            }}
                                        >
                                            {PROP_SIN_LIST.map((item, index) => (
                                                <Select.Option key={index} value={item.codigoCargo}>
                                                    {item.nombreCargo}
                                                </Select.Option>
                                            ))}
                                        </Select>
                                    </Form.Item>

                                    <Form.Item
                                        label="Nombre"
                                        // labelAlign="left"
                                        labelCol={{ xs: 24, sm: 4, md: 6, lg: 4 }}
                                        wrapperCol={{ xs: 24, sm: 20, md: 18, lg: 20 }}
                                        name="PRMT_NOMB_SOPE"
                                        style={{ marginBottom: 0 }}
                                        rules={[
                                            {
                                                required: true,
                                                message: "Por favor ingrese un nombre de perfil.",
                                            },
                                            { validator: validarCaracteresPerfil },
                                        ]}
                                    >
                                        <Input
                                            size="small"
                                            allowClear
                                            placeholder="Ej. ANALISTA DE OPERACIONES"
                                            disabled={esSoloLecturaDetalle}
                                            onInput={(e: any) => {
                                                const input = e.nativeEvent.target;
                                                const cursor = input.selectionStart;
                                                const limpio = input.value
                                                    .replace(/[^a-zA-Z0-9\sñÑ\:\,\.()]/g, "")
                                                    .toUpperCase();
                                                input.value = limpio;
                                                input.selectionStart = cursor;
                                                input.selectionEnd = cursor;
                                            }}
                                        />
                                    </Form.Item>
                                </Flex>
                            </Col>

                            <Col xs={24} sm={24} md={12} lg={12}>
                                <Form.Item
                                    // labelAlign="left"
                                    labelCol={{ xs: 24, sm: 4, md: 6, lg: 3 }}
                                    wrapperCol={{ xs: 24, sm: 20, md: 18, lg: 21 }}
                                    label="Detalle"
                                    name="PRMT_DETA_SOPE"
                                    style={{ height: "auto", marginBottom: 10, marginTop:4 }}
                                    rules={[
                                        {
                                            required: true,
                                            message: "Por favor ingrese un detalle del perfil.",
                                        },
                                        { validator: validarCaracteresPerfil },
                                    ]}
                                >
                                    <Input.TextArea
                                        size="small"
                                        placeholder="Describa el alcance o motivo de la solicitud..."
                                        disabled={esSoloLecturaDetalle}
                                        showCount
                                        rows={5}
                                        maxLength={250}
                                        style={{ height: 96, resize: 'none' }}
                                        onInput={(e: any) => {
                                            const input = e.nativeEvent.target;
                                            const cursor = input.selectionStart;
                                            const limpio = input.value
                                                .replace(/[^a-zA-Z0-9\sñÑ\:\,\.()]/g, "")
                                                .toUpperCase();
                                            input.value = limpio;
                                            input.selectionStart = cursor;
                                            input.selectionEnd = cursor;
                                        }}
                                    />
                                </Form.Item>
                            </Col>
                        </Row>
                    </Form>

                        <Flex align="end" justify="flex-end" gap={5}>
                            {
                                action === "creaSoli" && tipoSoli === "altaPerf"
                                ? 
                                <>
                                    {
                                        PerfSele ? <Tag color="green"> { PerfSele.codigoPerfil + " - " + PerfSele.descripcionPerfil } </Tag> : null
                                    }
                                    <Button size="small" className="rnv_btp_dft" disabled={ PerfSele ? true: false } icon={ <Icon path={mdiContentPaste} size={.8} /> } onClick={ () => setStateModalPerf(true) } > Copiar Perfil </Button>
                                    {
                                        PerfSele ? <Button size="small" className="rnv_btp_dft" icon={ <Icon path={mdiReload} size={.8} /> } onClick={ 
                                            () => {
                                                resetAcceSistCopy()

                                                setPerfSele(null)
                                                setCopyPerf(false)
                                                
                                                setPerfNull(false, 3)
                                                setPerfNull(false, 4)
                                                setPerfNull(false, 17)

                                                setPerfAddi(false, 3)
                                                setPerfAddi(false, 4)
                                                setPerfAddi(false, 17)
                                            }
                                        }/> : null
                                    }
                                </>
                                : (action === "infoSoli" || action === "detaSoli" ) && tipoSoli === "modiPerf"
                                ? <Button size="small" className="rnv_btp_dft" icon={ <Icon path={mdiViewCompact} size={.8} /> } onClick={ () => setStateModalAcci(true) } > Ver Accesos Modificados </Button>
                                : null
                            }
                        </Flex> 

                    <div style={{ width: '100%'}}>
                        <Row gutter={[8, 8]}>
                            <Col xs={24} sm={24} md={12} lg={12} >
                                <Card 
                                    title={ 
                                    <Row gutter={[8,0]} style={{ alignItems: 'baseline'}} justify={'space-between'}>
                                        <Col xs={24} sm={24} md={12} lg={12}>
                                            <Title level={5}>Asignacion de Roles (Sistemas) </Title>
                                        </Col>
                                        <Col >
                                        <Radio.Group
                                            size="small"
                                            block
                                            className="rnv_rdg_dft"
                                            style={{alignSelf: 'center'}}
                                            options={tabRolesSistema.map((name, i) => ({
                                                label: name,
                                                value: String(i),
                                            }))}
                                            defaultValue="0"
                                            optionType="button"
                                            buttonStyle="solid"
                                            onChange={(e) => onChangeTabsRoles(e.target.value)}
                                        />
                                        </Col>
                                    </Row>
                                }
                                size="small"
                                >
                                    <Carousel
                                        ref={carouselSist}
                                        className="rnv-carousel-auto-height"
                                        arrows
                                        infinite={false}
                                        dots={false}
                                        // adaptiveHeight
                                        afterChange={(currentSlide) => {
                                            setActiveSlideSist(currentSlide);
                                            requestAnimationFrame(() => {
                                                carouselSist.current?.setDimensions?.();
                                            });
                                        }}
                                    >
                                        <div key={1} 
                                        // className="rnv_form_carusel"
                                        >
                                            <TableRoleSist
                                                PRMT_TIPO_SIST={1}
                                                PRMT_DATA_SIST={SistDomi.keysSele}
                                            />
                                        </div>

                                        <div key={2} 
                                        // className="rnv_form_carusel"
                                        >
                                            <TableRoleSist
                                                PRMT_TIPO_SIST={2}
                                                PRMT_DATA_SIST={SistInte.keysSele}
                                            />
                                        </div>

                                        <div key={3} 
                                        // className="rnv_form_carusel"
                                        >
                                            <TableRoleSist
                                                PRMT_TIPO_SIST={3}
                                                PRMT_DATA_SIST={SistExte.keysSele}
                                            />
                                        </div>

                                        <div key={4} 
                                        // className="rnv_form_carusel"
                                        >
                                            <TableRoleSist
                                                PRMT_TIPO_SIST={4}
                                                PRMT_DATA_SIST={SistRede.keysSele}
                                            />
                                        </div>
                                    </Carousel>
                                </Card>
                            </Col>
                            <Col xs={24} sm={24} md={12} lg={12} >
                                <Card 
                                    title={
                                        <Row gutter={[8,0]} style={{ alignItems: 'baseline'}} justify={'space-between'}>
                                            <Col xs={24} sm={24} md={12} lg={12}>
                                                <Title level={5}>Asignacion de Accesos (Menu) </Title>
                                            </Col>
                                            <Col>
                                            <Radio.Group
                                                size="small"
                                                block
                                                className="rnv_rdg_dft"
                                                options={tabAccesosMenu.map((name, i) => ({
                                                    label: name,
                                                    value: String(i),
                                                }))}
                                                defaultValue="0"
                                                optionType="button"
                                                buttonStyle="solid"
                                                onChange={(e) => onChangeTabsAccesos(e.target.value)}
                                            />  
                                            </Col>
                                        </Row>
                                    }
                                    size="small">
                                    <Carousel
                                        ref={carouselAcce}
                                        className="rnv-carousel-auto-height"
                                        arrows
                                        infinite={false}
                                        dots={false}
                                        // adaptiveHeight
                                        afterChange={(currentSlide) => {
                                            setActiveSlide(currentSlide);
                                            requestAnimationFrame(() => {
                                                carouselAcce.current?.setDimensions?.();
                                            });
                                        }}
                                    >
                                        <div key={1} 
                                            // className="rnv_form_carusel"
                                            >
                                            <TableAcceInfx
                                                PRMT_TIPO_SIST={3}
                                                PRMT_DATA_ACCE={accesNtb.keysSele}
                                                PRMT_DATA_ACCE_COPY={SINPRUS02_ACCE_NTB_PERF_COPY}
                                                PRMT_NULL_PERF={accesNtb.nullPerf}
                                                PRMT_ADDI_PERF={accesNtb.addiPerf}
                                                PRMT_LIST_ACCE_SOLI={
                                                    dataSoliPerf
                                                        ? dataSoliPerf.sistemasIntegrados.find((it) => it.codigoSistema === 3)?.accesos
                                                        : []
                                                }
                                            />
                                        </div>

                                        <div key={2} 
                                            // className="rnv_form_carusel"
                                            >
                                            <TableAcceInfx
                                                PRMT_TIPO_SIST={4}
                                                PRMT_DATA_ACCE={accesSai.keysSele}
                                                PRMT_DATA_ACCE_COPY={SINPRUS02_ACCE_SAI_PERF_COPY}
                                                PRMT_NULL_PERF={accesSai.nullPerf}
                                                PRMT_ADDI_PERF={accesSai.addiPerf}
                                                PRMT_LIST_ACCE_SOLI={
                                                    dataSoliPerf
                                                        ? dataSoliPerf.sistemasIntegrados.find((it) => it.codigoSistema === 4)?.accesos
                                                        : []
                                                }
                                            />
                                        </div>

                                        <div key={3} 
                                            // className="rnv_form_carusel"
                                            >
                                            <TableAcceRnv
                                                PRMT_TIPO_SIST={17}
                                                PRMT_DATA_ACCE={accesRnv.keysSele}
                                                PRMT_DATA_ACCE_COPY={SINPRUS02_ACCE_RNV_PERF_COPY}
                                                PRMT_ADDI_PERF={accesRnv.addiPerf}
                                                PRMT_NULL_PERF={accesRnv.nullPerf}
                                            />
                                        </div>
                                    </Carousel>
                                </Card>
                            </Col>
                        </Row>
                    </div>
                </Flex>
                
                <RnvModals title="Lista de Perfiles" width={1000} centered rnv_typeEventModap="rnv_inf" open={StateModalPerf} destroyOnClose rnv_onCanc={ () => { 
                    setStateModalPerf(false)
                    formSoliPerf.setFieldsValue({ PRMT_TIPO_PERF: 1 })
                    setTipoPerfil(1)
                }} >
                    <RnvLoading rnv_Loading={LIST_SIN_PERF_isLoading} >
                        <Table
                            size="small"
                            style={{ width: '100%' }}
                            columns={columns}
                            dataSource={LIST_SIN_PERF}
                            rowKey={"codigoPerfil"}
                            onRow={(record) => {
                                return {
                                    onClick: () => {
                                        SINPRUS02_ON_COPY_ACCE(record.codigoPerfil);
                                        setStateModalPerf(false)
                                        setCopyPerf(true)
                                        setPerfSele(record)
                                    },
                                    style: {
                                        cursor: "pointer"
                                    }
                                };
                            }}
                        />
                    </RnvLoading>
                </RnvModals>

                <RnvModals title="Cambios de Perfil" width={900} centered rnv_typeEventModap="rnv_inf" open={StateModalAcci} destroyOnClose rnv_onCanc={ () => setStateModalAcci(false)} >
                    <TableCambios DATA_SOUR_CAMB_PERF={dataSoliPerf ? fromatDataCamb(dataSoliPerf.cambiosPerfil) : []} />
                </RnvModals>

            </RnvLoading>
        </>
    )
}