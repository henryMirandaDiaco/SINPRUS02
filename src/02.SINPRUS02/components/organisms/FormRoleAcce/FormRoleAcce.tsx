import { Col, Form, Input, Row } from "antd";
import { FC, useEffect } from "react";
import { I_DATA_PERF } from "../../../interfaces/I_SINPRUS02";

interface I_FormRoleAcce {
    tipoForm: 'creaRole' | 'editRole' | 'copyRole';
    formRef02: any;
    dataRoleAcce?: I_DATA_PERF | null;
}

export const FormRoleAcce:FC<I_FormRoleAcce> = ( { tipoForm, formRef02, dataRoleAcce } ) => {

    const [ FORM_PERF_SIST ] = Form.useForm();

    useEffect(() => {
        if( tipoForm === "editRole" ){
            if(dataRoleAcce){
                FORM_PERF_SIST.setFieldsValue({
                    PRMT_ABRE_ROLE: dataRoleAcce.abreviacion,
                    PRMT_NOMB_ROLE: dataRoleAcce.nombre
                })
            }
        }
        if( tipoForm === "copyRole" ){
            if(dataRoleAcce){
                FORM_PERF_SIST.setFieldsValue({
                    PRMT_ABRE_ROLE: dataRoleAcce.abreviacion,
                    PRMT_NOMB_ROLE: dataRoleAcce.nombre
                })
            }
        }
    }, [tipoForm])

    useEffect(() => {
        formRef02.current = FORM_PERF_SIST
    }, [formRef02])
    
    return (
        <Form
            // layout="vertical"
            form={FORM_PERF_SIST}
        >
            <Row gutter={[ 8, 8]}>
                <Col xs={24} sm={24} md={12} lg={12}>
                    <Form.Item
                        label="Abrev. Perfil"
                        name={"PRMT_ABRE_ROLE"}
                        required
                        style={{margin:0}}
                        rules={[
                            { 
                                message: "ABREVIATURA DE PERFIL REQUERIDO!", 
                                required: true
                            },
                            { 
                                min: 3, 
                                message: "ABREVIATURA DEBE SER MINIMAMENTE DE 3 CARACTERES!" 
                            },
                            { 
                                max: 3, 
                                message: "ABREVIATURA DEBE SER MAXIMO DE 3 CARACTERES!" 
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
                        ]}
                    >
                        <Input 
                            size="small" 
                            style={{margin:0}}
                            min={3} 
                            maxLength={3} 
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

                <Col xs={24} sm={24} md={12} lg={12}>
                    <Form.Item
                        label="Nombre Perfil"
                        style={{margin:0}}
                        name={"PRMT_NOMB_ROLE"}
                        required
                        rules={[
                            {
                                message: "NOMBRE DE ROL REQUERIDO!",
                                required: true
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
                        ]}
                    >
                        <Input 
                            size="small" 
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
            {/* <Row align={"middle"} gutter={[8, 8]}>
                <Col xs={24} sm={24} md={4} lg={4}>
                    <Form.Item
                        label="Abrev. Perfil"
                        name={"PRMT_ABRE_ROLE"}
                        required
                        rules={[
                            { 
                                message: "ABREVIATURA DE PERFIL REQUERIDO!", 
                                required: true
                            },
                            { 
                                min: 3, 
                                message: "ABREVIATURA DEBE SER MINIMAMENTE DE 3 CARACTERES!" 
                            },
                            { 
                                max: 3, 
                                message: "ABREVIATURA DEBE SER MAXIMO DE 3 CARACTERES!" 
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
                        ]}
                    >
                        <Input 
                            size="small" 
                            min={3} 
                            maxLength={3} 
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
                <Col xs={24} sm={24} md={24} lg={24}>
                    <Form.Item
                        label="Nombre Perfil"
                        name={"PRMT_NOMB_ROLE"}
                        required
                        rules={[
                            {
                                message: "NOMBRE DE ROL REQUERIDO!",
                                required: true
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
                        ]}
                    >
                        <Input 
                            size="small" 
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
            </Row> */}
        </Form>
    )
}
