import { FC, useContext, useState } from 'react'
import { TestContext } from './TestContext';

export interface I_ProviderParams {
    children: JSX.Element | JSX.Element[];
    data: I_Data;
}

export interface I_Data {
    nombre: string;
    paterno: string;
    materno: string;
    edad: number;
}

export interface I_TestContext extends I_Data {
  datosCliente: DatosCliente | null;
  setDatosCliente: React.Dispatch<
    React.SetStateAction<DatosCliente | null>
  >;
}

export interface DatosCliente {
  codigoCliente: number;
  nombreCompleto: string;
}

export const ProviderTest:FC<I_ProviderParams> = ({ children, data }) => {
    const [datosCliente, setDatosCliente] = useState<DatosCliente | null>(
        null
    );
    return (
        <TestContext.Provider value={{
            ...data,
            datosCliente,
            setDatosCliente,
        }} >
            {children}
        </TestContext.Provider>
    )
}

export const useDatos = () => {
  const context = useContext(TestContext);

  if (!context) {
    throw new Error("useDatos debe utilizarse dentro de DatosProvider");
  }

  return context;
};