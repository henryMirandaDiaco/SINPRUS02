import { mdiAccountTie } from "@mdi/js"
import Icon from "@mdi/react"
import { Alert, Flex, List, Avatar, Descriptions, Divider, Typography,  } from "antd"
import { I_DATA_CARG } from "../../../interfaces/I_SINPRUS02"
import { FC } from "react"
import "./InfoFormPerf.scss"

interface I_InfoFormPerf {
    DATA_CARG_INFO: I_DATA_CARG | null
}

export const InfoFormPerf:FC<I_InfoFormPerf> = ( { DATA_CARG_INFO } ) => {

    if( DATA_CARG_INFO === null ) return <Alert message="Sin informacion de Propietarios a mostrar." type="info" showIcon />
    const { nombreCargo, tipoCargo, nivelCargo, cargoSupervisor } = DATA_CARG_INFO

    return (
        <>
        <Alert
    type="info"
    showIcon
    className="rnv_card_info"
    message={
        <Flex align="center" gap={8}>
            <span style={{ fontWeight: 600 }}>Información de Cargo</span>
        </Flex>
    }
    description={
        <div style={{ marginTop: 8 }}>
            <Descriptions
                className="rnv-desc-50-25-25"
                size="small"
                column={{ xs: 1, sm: 1, md: 3 }}
                layout="vertical"
                colon={false}
                items={[
                    {
                        key: "nombre",
                        label: <span style={{ color: "#8c8c8c", fontSize: 12 }}>Nombre de Cargo</span>,
                        children: <span style={{ fontWeight: 500 }}>{nombreCargo}</span>,
                    },
                    {
                        key: "tipo",
                        label: <span style={{ color: "#8c8c8c", fontSize: 12 }}>Tipo de Cargo</span>,
                        children: <span>{tipoCargo}</span>,
                    },
                    {
                        key: "nivel",
                        label: <span style={{ color: "#8c8c8c", fontSize: 12 }}>Nivel de Cargo</span>,
                        children: <span>{nivelCargo}</span>,
                    },
                ]}
            />

            <Divider style={{ margin: "12px 0", borderColor: "rgba(22, 119, 255, 0.2)" }} />

            <Flex vertical gap={8}>
                <span style={{ color: "#8c8c8c", fontSize: 12 }}>Cargos Superiores</span>
                {cargoSupervisor.length === 0 ? (
                    <Typography.Text type="secondary" italic>
                        Sin cargos superiores
                    </Typography.Text>
                ) : (
                    <List
                        size="small"
                        split={false}
                        dataSource={cargoSupervisor}
                        renderItem={(item) => (
                            <List.Item style={{ padding: "6px 0" }}>
                                <Flex align="center" gap={10} style={{ width: "100%" }}>
                                    <Avatar
                                        size={32}
                                        style={{ backgroundColor: "#ffffff", color: "#ff9d1b", flexShrink: 0 }}
                                        icon={<Icon path={mdiAccountTie} size={1} />}
                                    />
                                    <Flex vertical style={{ lineHeight: 1.3 }}>
                                        <span style={{ fontWeight: 500 }}>{item.descripcionCargo}</span>
                                        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                                            {item.descripcionTipoDependencia}
                                        </Typography.Text>
                                    </Flex>
                                </Flex>
                            </List.Item>
                        )}
                    />
                )}
            </Flex>
        </div>
    }
/>
        

{/* <Alert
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
        /> */}
        </>
        
    )
}
