import { mdiCheckCircleOutline, mdiClock, mdiMinus } from "@mdi/js"
import Icon from "@mdi/react"
import { Flex, Timeline } from "antd"
import { FC } from "react"
import { I_DATA_SOLI_PERF } from "../../../interfaces/I_SINPRUS02";

interface I_InfoSoliPerf {
    record: I_DATA_SOLI_PERF | null;
}

export const InfoSoliPerf:FC<I_InfoSoliPerf> = ( { record } ) => {

    if( record === null ) return <p>Sin Informacion a mostrar para la solicitud seleccionada.</p>

    return (
        <>
            <Flex vertical align="center" justify="center" style={{ padding: '15px' }}>
                <Timeline
                    style={{ width: '750px' }}
                    mode="alternate"
                    items={
                        [
                            {
                                dot: <Icon path={mdiCheckCircleOutline} size={1} />,
                                color: "green",
                                children: 'Solicitud Creada.',
                            },
                            {
                                dot: record.estado > 1 ? <Icon path={mdiCheckCircleOutline} size={1} /> :  record.estado > 1 ? <Icon path={mdiCheckCircleOutline} size={1} /> : <Icon path={mdiClock} size={1} />,
                                color: record.estado > 1 ? "green" :  record.estado > 1 ? "green" : "gray",
                                children: 'Solicitud Enviada.',
                            },
                            {
                                dot: record.estado === 2 ? <Icon path={mdiCheckCircleOutline} size={1} /> :  record.estado > 2 ? <Icon path={mdiCheckCircleOutline} size={1} /> : <Icon path={mdiClock} size={1} />,
                                color: record.estado === 2 ? "green" :  record.estado > 2 ? "green" : "gray",
                                children: 'Solicitud Revision.',
                            },
                            {
                                dot: record.estado === 3 ? <Icon path={mdiCheckCircleOutline} size={1} /> :  record.estado > 3 && record.estado === 4 ? <Icon path={mdiMinus} size={1} /> : <Icon path={mdiClock} size={1} />,
                                color: record.estado === 3 ? "green" :  record.estado > 3 ? "green" : "gray",
                                children: 'Solicitud Observada.',
                            },
                            {
                                dot: (record.estado === 4 ) ? <Icon path={mdiCheckCircleOutline} size={1} /> :  record.estado > 4 ? <Icon path={mdiCheckCircleOutline} size={1} /> : <Icon path={mdiClock} size={1} />,
                                color: record.estado === 4 ? "green" :  record.estado > 4 ? "green" : "gray",
                                children: 'Solicitud Aprobada.',
                            },
                            {
                                dot: ( record.estado === 4 && record.solicitudAutorizacion === true ) ? <Icon path={mdiCheckCircleOutline} size={1} /> : ( record.estado === 4 && record.solicitudAutorizacion === false ) ? <Icon path={mdiClock} size={1} /> : <Icon path={mdiClock} size={1} />,
                                color: ( record.estado === 4 && record.solicitudAutorizacion === true ) ? "green" : ( record.estado === 4 && record.solicitudAutorizacion === false ) ? "blue" : "gray",
                                children: `Solicitud de V.B. ${ record.solicitudAutorizacion ? "Enviada.": "Sin Enviar." }`,
                            },
                        ]
                    }
                />
            </Flex>
        </>
    )
}
