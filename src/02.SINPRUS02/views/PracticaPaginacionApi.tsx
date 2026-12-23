import { TableProps, Tag, Table } from "antd";
import { useState, useEffect } from "react";
import { Inicio } from "./ExtraViews/Inicio";
import { Usuarios } from "./ExtraViews/Usuarios";
import { ProviderTest } from "../contexts/contextTest/ProvideTest";

interface UserRow {
  id: number;
  name: string;
  email: string;
  company?: { name: string };
}

export const PracticaPaginacionApi: React.FC = () => {
  const [data, setData] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [paginaActual, setPaginaActual] = useState<number>(1);
  const [tamanioPagina, setTamanioPagina] = useState<number>(5);
  const [totalRegistros, setTotalRegistros] = useState<number>(0);

  const [vista, setVista] = useState("inicio");

  const onNavigateView = (view: string) => {
    setVista(view);
  };

  const cargarPagina = async (page: number, limit: number) => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${limit}`
      );
      const totalHeader = response.headers.get("x-total-count");
      const json: UserRow[] = await response.json();

      setData(json);
      setTotalRegistros(totalHeader ? Number(totalHeader) : json.length);
    } catch (error) {
      console.error("Error al consultar la API:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarPagina(paginaActual, tamanioPagina);
  }, [paginaActual, tamanioPagina]);

  const columns: TableProps<UserRow>["columns"] = [
    {
      title: "#",
      key: "nro",
      render: (_, __, index) => (paginaActual - 1) * tamanioPagina + index + 1,
    },
    {
      title: "Nombre",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Correo",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Empresa",
      key: "company",
      render: (_, record) => (
        <Tag color="blue">{record.company?.name || "Sin empresa"}</Tag>
      ),
    },
  ];

  const handleTableChange: TableProps<UserRow>["onChange"] = (pagination) => {
    setPaginaActual(pagination.current || 1);
    setTamanioPagina(pagination.pageSize || 5);
  };

  return (
    <ProviderTest data={{
          nombre: "Juan",
          paterno: "Pérez",
          materno: "López",
          edad: 25
        }}>
      <div style={{ padding: 16 }}>
        {vista === "inicio" && (
          <Inicio onNavigateView={onNavigateView} />
        )}

        {vista === "usuarios" && (
          <Usuarios onNavigateView={onNavigateView} />
        )}

        <p>
          <strong>Página actual:</strong> {paginaActual} |{" "}
          <strong>Total en API:</strong> {totalRegistros}
        </p>

        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          bordered
          loading={loading}
          pagination={{
            current: paginaActual,
            pageSize: tamanioPagina,
            total: totalRegistros,    
            pageSizeOptions: [3, 5, 10],
            showSizeChanger: true,
            showTotal: (total, range) =>
              `Página ${paginaActual} — Mostrando ${range[0]}-${range[1]} de ${total}`,
          }}
          onChange={handleTableChange}
          />
      </div>
    </ProviderTest>
  );
};