import { mdiAccountTie } from "@mdi/js"
import Icon from "@mdi/react"
import { Alert, Col, Flex, List, Row } from "antd"
import { I_DATA_CARG } from "../../../interfaces/I_SINPRUS02"
import { FC } from "react"

interface I_InfoFormPerf {
    DATA_CARG_INFO: I_DATA_CARG | null
}

export const InfoFormPerf:FC<I_InfoFormPerf> = ( { DATA_CARG_INFO } ) => {

    if( DATA_CARG_INFO === null ) return <Alert message="Sin informacion de Propietarios a mostrar." type="info" showIcon />
    const { nombreCargo, tipoCargo, nivelCargo, cargoSupervisor } = DATA_CARG_INFO

    return (
        <Alert
            message="Informacion de Cargo."
            description={
                <Row align={"middle"} gutter={[8, 8]} className="rnv_card_info">
                    <Col xs={24} sm={24} md={8} lg={8}> 
                        <Flex vertical gap={5} >
                            <span> <b>Nombre de Cargo:</b> </span>
                            <span>{ nombreCargo }</span>
                        </Flex>
                    </Col>
                    <Col xs={24} sm={24} md={8} lg={8}>  
                        <Flex vertical gap={5}>
                            <span><b>Tipo de Cargo:</b></span>
                            <span>{ tipoCargo }</span>
                        </Flex>
                    </Col>
                    <Col xs={24} sm={24} md={8} lg={8}>  
                        <Flex vertical gap={5}>
                            <span><b>Nivel de Cargo:</b></span>
                            <span>{ nivelCargo }</span>
                        </Flex>
                    </Col>
                    <Col xs={24} sm={24} md={24} lg={24}>  
                        <Flex vertical gap={5}>
                            <span> <b>Cargos Superiores:</b> </span>
                            {
                                cargoSupervisor.length == 0 ? <p>Sin cargos Superiores</p>  
                                : (<List
                                        itemLayout="horizontal"
                                        dataSource={ cargoSupervisor }
                                        renderItem={(item) => (
                                            <List.Item>
                                                <List.Item.Meta
                                                avatar={ <Icon path={mdiAccountTie} size={1} /> }
                                                title={ item.descripcionCargo }
                                                description={ item.descripcionTipoDependencia }
                                                />
                                            </List.Item>
                                    )}
                                />)
                            }
                        </Flex>
                    </Col>
                </Row>
            }
            type="info"
            showIcon
        />
    )
}
