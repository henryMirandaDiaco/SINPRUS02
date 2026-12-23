import { Alert, Card, Carousel, Col, Flex, Form, Input, Radio, Row, Select } from "antd";
import { FC, useContext, useEffect, useRef, useState } from "react";
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";
import { InfoFormPerf } from "../../atoms";
import { useListPropPerf } from "../../../hooks";
import { TableRoleSist } from "../../molecules";
import { TableAcceInfx } from "../../molecules/TableAcceInfx/TableAcceInfx";
import { TableAcceRnv } from "../../molecules/TableAcceRnv/TableAcceRnv";
import Title from "antd/es/typography/Title";

interface I_FormPerf {
    formRef01: any;
}

export const FormPerf:FC<I_FormPerf> = ( { formRef01 } ) => {

    const { StateSINPRUS02: { action, tipoSoli, dataMaesPerf, dataSoliPerf, perf, accesNtb, accesSai, accesRnv, SistDomi, SistInte, SistExte, SistRede } } = useContext(AppRnvContext);
    const { PROP_SIN_LIST, PROP_SIN_LIST_isError, PROP_SIN_LIST_isLoading } = useListPropPerf( { PRMT_KEYQ_LIST_SUPE: "KEY_SIN_PROP_PERF_EXIS", PRMT_CODI_CARG: dataMaesPerf ? dataMaesPerf.codigoCargo : 0 } );

    const [, setActiveSlideSist] = useState(0);
    const [, setActiveSlideAcce] = useState(0);

    const [ formPerf ] = Form.useForm();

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

    const mostrarPropietario = !(action === "perfDeta" && tipoSoli === "view");

    const tabRolesSistema = ['Dominio', 'Integrados', 'Externos', 'Red'];
    const tabAccesosMenu = ['NetBank', 'Sai', 'Renuevo'];

    const onChangeTabsRoles = (key: string) => {
        handleGoToSist(Number(key))
    };

    const onChangeTabsAccesos = (key: string) => {
        handleGoToAcce(Number(key))
    };

    const esSoloLecturaDetalle =
        tipoSoli === "modiPerf" ||
        action === "infoSoli" ||
        action === "detaSoli" ||
        tipoSoli === "bajaPerf";
    const REGEX_PERFIL = /^[a-zA-Z0-9\sñÑ\:\,\.()]+$/;
    const validarCaracteresPerfil = (_: unknown, value?: string) => {
    if (!value || REGEX_PERFIL.test(value)) {
        return Promise.resolve();
    }

    

    return Promise.reject(new Error("NO SE PERMITEN CARACTERES ESPECIALES."));
    };

    useEffect(() => {
        formRef01.current = formPerf
    }, [formRef01])

    useEffect(() => {
        if(perf){
            formPerf.setFieldsValue({
                PRMT_CODI_PERF: perf.codigoPerfil,
                PRMT_NOMB_SOPE: perf.nombrePerfil,
                PRMT_DETA_SOPE: perf.descripcionPerfil
            })
        }
    }, [perf])
    
    return (
        <>
            <Flex vertical gap={16} align="center" justify="center" style={{paddingBottom:16}}>
                <Row>
                    <Col xs={24} sm={24} md={24} lg={24}>
                        {
                            action === "editSoli" || action === "infoSoli" || action === "detaSoli" ? <Alert message={ ` Nro de Solicitud: ${ dataSoliPerf?.numeroSolicitud } - Fecha de Registro: ${ dataSoliPerf?.fechaSolicitud } - Estado: ${ dataSoliPerf?.descripcionEstado } - Observaciones: ${ dataSoliPerf?.observacion ? dataSoliPerf?.observacion : "SIN OBSERVACIONES" }`  } type="warning" showIcon /> : null
                        }
                    </Col>     
                </Row>
                <InfoFormPerf DATA_CARG_INFO={ dataMaesPerf }  />
                <Form
                    form={formPerf}
                    style={{ width: '100%' }}
                >
                    <Row gutter={[8, 8]} align="stretch">
                        <Col xs={24} sm={24} md={12} lg={12}>
                            <Flex vertical style={{ height: "100%" }}>
                                <Form.Item
                                    label="Código"
                                    name="PRMT_CODI_PERF"
                                    // labelAlign="left"
                                    labelCol={{ xs: 24, sm: 4, md: 6, lg: 3 }}
                                    wrapperCol={{ xs: 24, sm: 20, md: 18, lg: 21 }}
                                    style={{ marginBottom: 0 }}
                                >
                                    <Input disabled size="small" style={{ width: "100%", margin: 0 }} />
                                </Form.Item>

                                <Form.Item
                                    label="Nombre"
                                    name="PRMT_NOMB_SOPE"
                                    // labelAlign="left"
                                    labelCol={{ xs: 24, sm: 4, md: 6, lg: 3 }}
                                    wrapperCol={{ xs: 24, sm: 20, md: 18, lg: 21 }}
                                    style={{ marginBottom: 0 }}
                                    rules={[
                                        {
                                            required: true,
                                            message: "Por favor ingrese un nombre de perfil.",
                                        },
                                        {
                                            validator: (_, value) => {
                                                if (!value || /^[a-zA-Z0-9\sñÑ\:\,\.()]+$/.test(value)) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(
                                                    new Error("NO SE PERMITEN CARACTERES ESPECIALES.")
                                                );
                                            },
                                        },
                                    ]}
                                >
                                    <Input
                                        size="small"
                                        disabled
                                        style={{ width: "100%", margin: 0 }}
                                        onInput={(e: any) => {
                                            const pattern = new RegExp(/^[a-zA-Z0-9\sñÑ\:\,\.()]+$/, "i");
                                            if (!pattern.test(e.nativeEvent.target.value)) {
                                                e.nativeEvent.target.value = e.nativeEvent.target.value
                                                    .slice(0, -1)
                                                    .toUpperCase();
                                            }
                                            e.nativeEvent.target.value = e.nativeEvent.target.value.toUpperCase();
                                        }}
                                    />
                                </Form.Item>

                                {mostrarPropietario && (
                                    <Form.Item
                                        label="Propietario"
                                        name="PRMT_CODI_PROP"
                                        // labelAlign="left"
                                        labelCol={{ xs: 24, sm: 4, md: 6, lg: 3 }}
                                        wrapperCol={{ xs: 24, sm: 20, md: 18, lg: 21 }}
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
                                            style={{ width: "100%", margin: 0 }}
                                            placeholder="Seleccione un propietario"
                                            disabled={action === "infoSoli" || action === "detaSoli"}
                                            loading={PROP_SIN_LIST_isLoading}
                                            status={PROP_SIN_LIST_isError ? "error" : undefined}
                                            filterOption={(input, option) => {
                                                const children = option?.children?.toString().toLocaleUpperCase() || "";
                                                return children.includes(input.toLocaleUpperCase());
                                            }}
                                        >
                                            {PROP_SIN_LIST.map((item, index) => (
                                                <Select.Option key={index} value={item.codigoCargo}>
                                                    {item.nombreCargo}
                                                </Select.Option>
                                            ))}
                                        </Select>
                                    </Form.Item>
                                )}
                            </Flex>
                        </Col>

                        <Col xs={24} sm={24} md={12} lg={12}>
                            <Form.Item
                                className="rnv_detalle_item"
                                // labelAlign="left"
                                labelCol={{ xs: 24, sm: 4, md: 6, lg: 3 }}
                                wrapperCol={{ xs: 24, sm: 20, md: 18, lg: 21 }}
                                label="Detalle"
                                name="PRMT_DETA_SOPE"
                                style={{ height: "100%", marginBottom: 10, marginTop:4 }}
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
                                    maxLength={250}
                                    rows={5}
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
                <div style={{ width: '100%' }} >
                    <Row align={"top"} gutter={[8, 8]}>
                        <Col xs={24} sm={24} md={12} lg={12} >
                            <Card 
                                size="small" 
                                title={
                                    <Row gutter={[8,0]} style={{alignItems: 'center'}} justify={'space-between'}>
                                        <Col xs={24} sm={24} md={12} lg={12}>
                                            <Title level={5}>Asignacion de Roles (Sistemas) </Title>
                                        </Col>
                                        <Col >
                                        <Radio.Group
                                            size="small"
                                            block
                                            className="rnv_rdg_dft"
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
                                styles={{body: {padding:'8px 8px' } }}
                                >
                                <Carousel
                                    ref={carouselSist}
                                    className="rnv-carousel-auto-height"
                                    arrows
                                    infinite={false}
                                    dots={false}
                                    afterChange={(currentSlide) => {
                                        setActiveSlideSist(currentSlide);
                                        requestAnimationFrame(() => {
                                            carouselSist.current?.setDimensions?.();
                                        });
                                    }}
                                >
                                    <div key={1}>
                                        <div 
                                        // className="rnv_form_carusel"
                                        >
                                            <TableRoleSist
                                                PRMT_TIPO_SIST={1}
                                                PRMT_DATA_SIST={SistDomi.keysSele}
                                            />
                                        </div>
                                    </div>

                                    <div key={2}>
                                        <div className="rnv_form_carusel">
                                            <TableRoleSist
                                                PRMT_TIPO_SIST={2}
                                                PRMT_DATA_SIST={SistInte.keysSele}
                                            />
                                        </div>
                                    </div>

                                    <div key={3}>
                                        <div className="rnv_form_carusel">
                                            <TableRoleSist
                                                PRMT_TIPO_SIST={3}
                                                PRMT_DATA_SIST={SistExte.keysSele}
                                            />
                                        </div>
                                    </div>

                                    <div key={4}>
                                        <div className="rnv_form_carusel">
                                            <TableRoleSist
                                                PRMT_TIPO_SIST={4}
                                                PRMT_DATA_SIST={SistRede.keysSele}
                                            />
                                        </div>
                                    </div>
                                </Carousel>
                            </Card>
                        </Col>
                        <Col xs={24} sm={24} md={12} lg={12} >
                            <Card 
                                size="small" title={
                                    <Row gutter={[8,0]} style={{ alignItems: 'center'}} justify={'space-between'}>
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
                                styles={{body: {padding:'8px 8px' } }}
                                style={{paddingBottom: '0'}}
                                >
                                <Carousel
                                    ref={carouselAcce}
                                    className="rnv-carousel-auto-height"
                                    arrows
                                    infinite={false}
                                    dots={false}
                                    // adaptiveHeight
                                    afterChange={(currentSlide) => {
                                        setActiveSlideAcce(currentSlide);
                                        requestAnimationFrame(() => {
                                            carouselAcce.current?.setDimensions?.();
                                        });
                                    }}
                                >
                                    <div key={1}>
                                        <div className="rnv_form_carusel">
                                            <TableAcceInfx
                                                PRMT_TIPO_SIST={3}
                                                PRMT_DATA_ACCE={accesNtb.keysSele}
                                                PRMT_ADDI_PERF={accesNtb.addiPerf}
                                                PRMT_NULL_PERF={accesNtb.nullPerf}
                                                PRMT_LIST_ACCE_SOLI={
                                                    dataSoliPerf
                                                        ? dataSoliPerf.sistemasIntegrados.find((it) => it.codigoSistema === 3)?.accesos
                                                        : []
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div key={2}>
                                        <div className="rnv_form_carusel">
                                            <TableAcceInfx
                                                PRMT_TIPO_SIST={4}
                                                PRMT_DATA_ACCE={accesSai.keysSele}
                                                PRMT_ADDI_PERF={accesSai.addiPerf}
                                                PRMT_NULL_PERF={accesSai.nullPerf}
                                                PRMT_LIST_ACCE_SOLI={
                                                    dataSoliPerf
                                                        ? dataSoliPerf.sistemasIntegrados.find((it) => it.codigoSistema === 4)?.accesos
                                                        : []
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div key={3}>
                                        <div className="rnv_form_carusel">
                                            <TableAcceRnv
                                                PRMT_TIPO_SIST={17}
                                                PRMT_DATA_ACCE={accesRnv.keysSele}
                                                PRMT_ADDI_PERF={accesRnv.addiPerf}
                                                PRMT_NULL_PERF={accesRnv.nullPerf}
                                            />
                                        </div>
                                    </div>
                                </Carousel>
                            </Card>
                        </Col>
                    </Row>
                </div>
            </Flex>
        {/* </RnvLoading> */}
        </>
    )
}
