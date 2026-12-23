import { Button } from "antd";
import Title from "antd/es/typography/Title";
import { useContext, useEffect } from "react";
import { TestContext } from "../../contexts/contextTest/TestContext";

interface Props {
  onNavigateView: (view: string) => void;
}

export const Usuarios= ({onNavigateView}: Props) => {

    const context = useContext(TestContext);

    useEffect(() => {
    }, [context?.datosCliente]);



    return (
        <>
            <Title> {"Pagina de Usuarios"} </Title>
            {
                <section>
                    <Title level={3} > {context?.datosCliente?.codigoCliente} </Title>
                    <Title level={3} > {context?.datosCliente?.nombreCompleto} </Title>
                </section>
            }
            <Button onClick={() => onNavigateView("inicio")}>
                Ir a Inicio
            </Button>
        </>
    )
}