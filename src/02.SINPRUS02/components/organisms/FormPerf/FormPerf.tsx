import { Alert, Button, Card, Carousel, Col, Flex, Form, Input, Row, Select } from "antd";
import { FC, useContext, useEffect, useRef, useState } from "react";
import { AppRnvContext } from "../../../contexts/contextAppRnv/AppRnvContext";
import { InfoFormPerf } from "../../atoms";
import { useListPropPerf } from "../../../hooks";
import { TableRoleSist } from "../../molecules";
import { TableAcceInfx } from "../../molecules/TableAcceInfx/TableAcceInfx";
import { TableAcceRnv } from "../../molecules/TableAcceRnv/TableAcceRnv";

interface I_FormPerf {
    formRef01: any;
}

export const FormPerf:FC<I_FormPerf> = ( { formRef01 } ) => {

    const { StateSINPRUS02: { action, tipoSoli, dataMaesPerf, dataSoliPerf, perf, accesNtb, accesSai, accesRnv, SistDomi, SistInte, SistExte, SistRede } } = useContext(AppRnvContext);
    const { PROP_SIN_LIST, PROP_SIN_LIST_isError, PROP_SIN_LIST_isLoading } = useListPropPerf( { PRMT_KEYQ_LIST_SUPE: "KEY_SIN_PROP_PERF_EXIS", PRMT_CODI_CARG: dataMaesPerf ? dataMaesPerf.codigoCargo : 0 } );

    const [ formPerf ] = Form.useForm();

    const [TipoRoles, setTipoRoles] = useState<number>(0);
    const carouselSist = useRef<any>(null);  
    const handleGoToSist = (index: number) => {
        if (carouselSist.current) {
            carouselSist.current.goTo(index);
        }
    };
        
    const [TipoAcce, setTipoAcce] = useState<number>(0);
    const carouselAcce = useRef<any>(null);  
    const handleGoToAcce = (index: number) => {
        if (carouselAcce.current) {
            carouselAcce.current.goTo(index);
        }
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
            <Flex vertical gap={16} align="center" justify="center">
                <Col xs={24} sm={24} md={24} lg={24} style={{paddingTop: '16px'}}>
                    {
                        action === "editSoli" || action === "infoSoli" || action === "detaSoli" ? <Alert message={ ` Nro de Solicitud: ${ dataSoliPerf?.numeroSolicitud } - Fecha de Registro: ${ dataSoliPerf?.fechaSolicitud } - Estado: ${ dataSoliPerf?.descripcionEstado } - Observaciones: ${ dataSoliPerf?.observacion ? dataSoliPerf?.observacion : "SIN OBSERVACIONES" }`  } type="warning" showIcon /> : null
                    }
                </Col>     
                <InfoFormPerf DATA_CARG_INFO={ dataMaesPerf }  />
                <Form
                    style={{ width: '100%' }}
                    // layout="vertical"
                    form={formPerf}
                >
                    <Row align={"stretch"} gutter={[8,8]} >    
                        <Col xs={24} sm={24} md={4} lg={12} >
                            <Form.Item
                                label="Codigo de Perfil"
                                name="PRMT_CODI_PERF"
                                labelCol={{ span: 8 }}      // Ancho que ocupará el label (de 24 columnas)
                                wrapperCol={{ span: 16 }}   // Ancho que ocupará el input (8 + 16 = 24)
                                style={{ margin: 0 }}
                            >
                                <Input disabled size="small" style={{ width: '100%', margin: 0 }} />
                            </Form.Item>

                            <Form.Item 
                                label="Nombre de Perfil"
                                labelCol={{ span: 8 }}      // Ancho que ocupará el label (de 24 columnas)
                                wrapperCol={{ span: 16 }}
                                name="PRMT_NOMB_SOPE" 
                                style={{margin:0}}
                                rules={
                                    [
                                        {
                                            required: true,
                                            message: "Porfavor ingrese un nombre de perfil."
                                        },
                                        {
                                            validator: (_, value) => {
                                                if (!value || /^[a-zA-Z0-9\sñÑ\:\,\.()]+$/.test(value)) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(
                                                    new Error(
                                                        "NO SE PERMITEN CARACTERES ESPECIALES."
                                                    )
                                                );
                                            }
                                        }
                                    ]
                                }
                            >
                                <Input 
                                    size="small" disabled 
                                    style={{margin:0}}
                                    onInput={(e: any) => {
                                        const pattern = new RegExp(/^[a-zA-Z0-9\sñÑ\:\,\.()]+$/, 'i')
                                        if(!pattern.test(e.nativeEvent.target.value)){
                                            e.nativeEvent.target.value = e.nativeEvent.target.value.slice(0, -1).toUpperCase();
                                        }
                                        e.nativeEvent.target.value = e.nativeEvent.target.value.toUpperCase()
                                    }}
                                />
                            </Form.Item>

                            {
                                action === "perfDeta" && tipoSoli === "view" ? null :
                                <Form.Item 
                                    label="Propietario de Perfil"
                                    labelCol={{ span: 8 }}      // Ancho que ocupará el label (de 24 columnas)
                                    wrapperCol={{ span: 16 }}
                                    name="PRMT_CODI_PROP" 
                                    style={{margin:0}}
                                    rules={
                                        [
                                            {
                                                required: true,
                                                message: "Porfavor seleccione un propietario para el perfil."
                                            }
                                        ]
                                    }
                                >
                                    <Select
                                        size="small"
                                        showSearch
                                        style={{ width: '100%', margin:0 }}
                                        placeholder="Seleccione un propietario"
                                        disabled={ action === "infoSoli" || action === "detaSoli" }
                                        loading={ PROP_SIN_LIST_isLoading }
                                        status={ PROP_SIN_LIST_isError ? "error" : "" }
                                        filterOption={(input, option) => {
                                            const children = option?.children?.toString().toLocaleUpperCase() || "";
                                            return children.includes(input.toLocaleUpperCase());
                                        }}
                                    >
                                        {
                                            PROP_SIN_LIST.map( (item, index ) => (
                                                <Select.Option key={index} value={item.codigoCargo}>{item.nombreCargo}</Select.Option>
                                            ))
                                        }
                                    </Select>
                                </Form.Item>
                            }
                        </Col>

                        <Col xs={24} sm={24} md={8} lg={12}>
                            <Form.Item
                                layout="vertical"
                                label="Detalle de Solicitud de Perfil" 
                                name={"PRMT_DETA_SOPE"} 
                                style={{margin:0}}
                                rules={
                                    [
                                        {
                                            required: true,
                                            message: "Porfavor Ingrese una detalle del Perfil"
                                        },
                                        {
                                            validator: (_, value) => {
                                                if (!value || /^[a-zA-Z0-9\sñÑ\:\,\.()]+$/.test(value)) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(
                                                    new Error(
                                                        "NO SE PERMITEN CARACTERES ESPECIALES."
                                                    )
                                                );
                                            }
                                        }
                                    ]
                                }
                            >
                                <Input.TextArea size="small" disabled showCount 
                                    maxLength={250} 
                                    rows={2}
                                    style={{margin:0}}
                                    onInput={(e: any) => {
                                        const pattern = new RegExp(/^[a-zA-Z0-9\sñÑ\:\,\.()]+$/, 'i')
                                        if(!pattern.test(e.nativeEvent.target.value)){
                                            e.nativeEvent.target.value = e.nativeEvent.target.value.slice(0, -1).toUpperCase();
                                        }
                                        e.nativeEvent.target.value = e.nativeEvent.target.value.toUpperCase()
                                    }}
                                />
                            </Form.Item>
                        </Col>

                        
                    </Row>
                </Form>
                <div style={{ width: '100%' }} >
                    <Row align={"top"} gutter={[8, 8]}>
                        <Col xs={24} sm={24} md={12} lg={12} >
                            <Card title="Asignacion de Roles a nivel de Sistemas" styles={{body: {padding:'8px 8px' } }}>
                                {/* <div>
                                    { (TipoRoles + 1) === 1 ? "Dominio" : (TipoRoles + 1) === 2 ? "Integrados" : (TipoRoles + 1) === 3 ? "Externos" : (TipoRoles + 1) === 4 ? "Red" : "S/D"}
                                </div> */}
                                    <Flex gap={15} align="flex-start" justify="flex-start">
                                        <Button className={ TipoRoles === 0 ? "rnv_btp_dft" : "rnv_bts_dft"}  onClick={() => handleGoToSist(0)}  >Dominio</Button>
                                        <Button className={ TipoRoles === 1 ? "rnv_btp_dft" : "rnv_bts_dft"}  onClick={() => handleGoToSist(1)}  >Integrados</Button>
                                        <Button className={ TipoRoles === 2 ? "rnv_btp_dft" : "rnv_bts_dft"}  onClick={() => handleGoToSist(2)}  >Externos</Button>
                                        <Button className={ TipoRoles === 3 ? "rnv_btp_dft" : "rnv_bts_dft"}  onClick={() => handleGoToSist(3)}  >Red</Button>
                                    </Flex>
                                <Carousel
                                    ref={carouselSist}
                                    afterChange={(current) => setTipoRoles(current)}
                                    arrows
                                    infinite={false}
                                    dots={false}
                                >
                                    <div>
                                        <div className="rnv_form_carusel">
                                            <TableRoleSist 
                                                key={1} 
                                                PRMT_TIPO_SIST={1} 
                                                PRMT_DATA_SIST={SistDomi.keysSele} 
                                            /> 
                                        </div>
                                    </div>
                                    <div>
                                        <div className="rnv_form_carusel">
                                            <TableRoleSist 
                                                key={2} 
                                                PRMT_TIPO_SIST={2} 
                                                PRMT_DATA_SIST={SistInte.keysSele} 
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="rnv_form_carusel">
                                            <TableRoleSist 
                                                key={3} 
                                                PRMT_TIPO_SIST={3} 
                                                PRMT_DATA_SIST={SistExte.keysSele} 
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="rnv_form_carusel">
                                            <TableRoleSist 
                                                key={4} 
                                                PRMT_TIPO_SIST={4} 
                                                PRMT_DATA_SIST={SistRede.keysSele} 
                                            />
                                        </div>
                                    </div>               
                                </Carousel>
                            </Card>
                        </Col>
                        <Col xs={24} sm={24} md={12} lg={12} >
                            <Card title="Asignacion de Accesos a nivel de Menu" styles={{body: {padding:'8px 8px' } }}>
                                <Flex gap={15} align="flex-start" justify="flex-start">
                                    <Button className={ TipoAcce === 0 ? "rnv_btp_dft" : "rnv_bts_dft" } onClick={() => handleGoToAcce(0)} >Netbank</Button>
                                    <Button className={ TipoAcce === 1 ? "rnv_btp_dft" : "rnv_bts_dft" } onClick={() => handleGoToAcce(1)} >Sai</Button>
                                    <Button className={ TipoAcce === 2 ? "rnv_btp_dft" : "rnv_bts_dft" } onClick={() => handleGoToAcce(2)} >Renuevo</Button>
                                </Flex>
                                <Carousel
                                    ref={carouselAcce}
                                    afterChange={(current) => setTipoAcce(current)}
                                    arrows
                                    infinite={false}
                                    dots={false}
                                >
                                    <div>
                                        <div className="rnv_form_carusel">
                                            <TableAcceInfx 
                                                key={1} 
                                                PRMT_TIPO_SIST={3} 
                                                PRMT_DATA_ACCE={ accesNtb.keysSele } 
                                                PRMT_ADDI_PERF={ accesNtb.addiPerf }
                                                PRMT_NULL_PERF={ accesNtb.nullPerf }
                                                PRMT_LIST_ACCE_SOLI={ 
                                                    dataSoliPerf ? dataSoliPerf.sistemasIntegrados.find( it => it.codigoSistema === 3 )?.accesos : []
                                                } 
                                            />    
                                        </div>
                                    </div>
                                    <div>
                                        <div className="rnv_form_carusel">
                                            <TableAcceInfx 
                                                key={2} 
                                                PRMT_TIPO_SIST={4} 
                                                PRMT_DATA_ACCE={ accesSai.keysSele } 
                                                PRMT_ADDI_PERF={ accesSai.addiPerf }
                                                PRMT_NULL_PERF={ accesSai.nullPerf }
                                                PRMT_LIST_ACCE_SOLI={ 
                                                    dataSoliPerf ? dataSoliPerf.sistemasIntegrados.find( it => it.codigoSistema === 4 )?.accesos : [] 
                                                }
                                            />    
                                        </div>
                                    </div>
                                    <div>
                                        <div className="rnv_form_carusel">
                                            <TableAcceRnv
                                                key={3} 
                                                PRMT_TIPO_SIST={17} 
                                                PRMT_DATA_ACCE={accesRnv.keysSele}
                                                PRMT_ADDI_PERF={ accesRnv.addiPerf }
                                                PRMT_NULL_PERF={ accesRnv.nullPerf }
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
