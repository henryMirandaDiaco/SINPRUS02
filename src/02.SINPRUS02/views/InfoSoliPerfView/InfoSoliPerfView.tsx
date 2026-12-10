import { useContext, useState } from "react"
import { RnvView } from "../../../01.dynasty/components/UI/templates"
import { FormSoliPerf } from "../../components/organisms/FormSoliPerf/FormSoliPerf"
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext"
import { RnvModals } from "../../../01.dynasty/components/UI/templates/RnvModals/RnvModals/RnvModals"
import { Alert, Button, Col, Flex, Form, Input, Row } from "antd"
import { ContextAccion } from "../../contexts/contextAcci/ContextAcci"
import Icon from "@mdi/react"
import { mdiCheckCircleOutline, mdiCloseCircleOutline } from "@mdi/js"

export const InfoSoliPerfView = () => {

    const { StateSINPRUS02: { action, dataSoliPerf }, EventSINPRUS02: { onNavigateView } } = useContext(AppRnvContext)
    const { PARA_ACCI: { formRef01, SINPRUS02_MUTA_SOLI_PERF_isPending }, METO_ACCI: { onAproSoliPerf, onRechSoliPerf } } = useContext( ContextAccion );

    const [ObseRecha, setObseRecha] = useState<string>("")
    const [StateModalRech, setStateModalRech] = useState<boolean>(false)
    //rnv_onDeclainLayoutForm={ () => setStateModalRech(true) }
    //rnv_TextBtnSucc="Aprobar"
    //rnv_onSuccessLayoutForm={ () => { if(dataSoliPerf){ onAproSoliPerf(dataSoliPerf)} }} 
    return (
        <>
            <RnvView 
                rnv_loadingLayoutForm={SINPRUS02_MUTA_SOLI_PERF_isPending}
                rnv_titleLayoutForm="Información de Solicitud" 
                rnv_typeEventLayoutForm={ action === "infoSoli" ? "rnv_dyna" : "rnv_info" } 
                rnv_TextBtnCanc="Cancelar"
                rnv_onCancelLayoutForm={() => onNavigateView(0, 'listSoli', 'view') } 
                children2={
                    <>
                        <Button className="rnv_btp_dft" icon={ <Icon path={mdiCheckCircleOutline} size={.8} />} onClick={ () => { if( dataSoliPerf ){ onAproSoliPerf(dataSoliPerf) } } } >Aprobar</Button>
                        <Button type="primary" danger icon={ <Icon path={mdiCloseCircleOutline} size={.8} /> } onClick={ () => setStateModalRech(true) }>Rechazar</Button>
                    </>
                }
            >
                <FormSoliPerf formRef01={formRef01} />
            </RnvView>
            <RnvModals 
                title="Rechazo de Solicitud" 
                open={StateModalRech} 
                rnv_typeEventModap="rnv_edi" 
                destroyOnClose 
                centered
                rnv_TextBtnSucc="Rechazar"
                rnv_onSucc={ () => {
                    if(dataSoliPerf){
                        onRechSoliPerf(dataSoliPerf, ObseRecha)
                    }
                }} 
                rnv_onCanc={ () => setStateModalRech(false) }
            >
                <Flex align="center" justify="center" gap={15} vertical>
                    <Alert message="¿POR FAVOR INGRESE UNA RAZÓN O MOTIVO DE OBSERVACIÓN?" type="info" showIcon />
                    <Form
                        layout="vertical"
                        style={{ width:'100%' }}
                    >
                       <Form.Item 
                            label="Observaciones"
                            name={"PRMT_DETA_RECH"} 
                            rules={[

                                {
                                    validator: (_, value) => {
                                        if (!value || /^[a-zA-Z0-9\sñÑ]+$/.test(value)) {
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
                            <Row align={"top"} gutter={[48, 8]} >
                                <Col xs={24} sm={24} md={24} lg={24}>
                                    <Input.TextArea size="small" style={{ width: '100%' }} onInput={(e: any) => e.nativeEvent.target.value = e.nativeEvent.target.value.toUpperCase()} onChange={(e) => setObseRecha(e.target.value)} />
                                </Col>
                            </Row>
                        </Form.Item>
                    </Form>
                </Flex>
            </RnvModals>
        </>
    )
}
