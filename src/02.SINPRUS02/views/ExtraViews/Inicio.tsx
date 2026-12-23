import { Button, Form, Input, InputNumber } from "antd";
import Title from "antd/es/typography/Title";
import { useContext } from "react";
import { TestContext } from "../../contexts/contextTest/TestContext";
import { DatosCliente } from "../../contexts/contextTest/ProvideTest";


// interface I_Formulario {
//     nombre: string,
//     paterno: string,
//     materno: string,
//     edad: number
// }

interface Props {
  onNavigateView: (view: string) => void;
}

export const Inicio= ({onNavigateView}: Props) => {

    const context = useContext(TestContext);

    const [formInicio] = Form.useForm<DatosCliente>();

    // const handleEnviar = () => {
    //     context?.setDatosCliente({
    //         codigoCliente: 123,
    //         nombreCompleto: "Juan Pérez",
    //     });

    //     onNavigateView("usuarios");
    // };

        const handleGuardar = (values: DatosCliente) => {
            context?.setDatosCliente(values);
            onNavigateView("usuarios");
        };

    return (
        <>
            <Title> {"Pagina de Inicio"} </Title>
            <Form 
                form={formInicio}
                onFinish={handleGuardar}>
                <Form.Item
                    label="nombreCompleto"
                    name="nombreCompleto"
                    rules={[
                    {
                        required: true,
                        message: "Ingrese el nombre Completo",
                    },
                    ]}
                >
                    <Input placeholder="nombre Completo" />
                </Form.Item>
                
                <Form.Item
                    label="codigoCliente"
                    name="codigoCliente"
                    rules={[
                    {
                        required: true,
                        message: "Ingrese el dato",
                    },
                    ]}
                >
                    <InputNumber
                    style={{ width: "100%" }}
                    placeholder="codigo Cliente"
                    />
                </Form.Item>
                <Button type="primary" htmlType="submit">
                    Guardar y continuar
                </Button>
            </Form>
            

            <Button type="primary" htmlType="submit">
                Guardar y continuar
            </Button>
        </>
    )
}