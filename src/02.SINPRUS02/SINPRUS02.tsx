import { FC } from "react"
import ESes from 'antd/locale/es_ES'
import { I_RnvMode, IRnvSessionParams } from "../01.dynasty/interfaces"
import { useRenuevo } from "../01.dynasty/hooks/00.Dyna";
import { ConfigProvider, Modal, notification } from "antd";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RenuevoProvider } from "../01.dynasty/context";
import { RnvLayout } from "../01.dynasty/components/UI/templates";
import { RnvFooter, RnvHeader } from "../01.dynasty/components/UI/molecules";
import { AppRnvProvider } from "./contexts";
import { AppRnv } from "./views/AppRnv";
import { useInicializaContext } from "../01.dynasty/hooks/context";

const clientSINPRUS02 = new QueryClient();

export const SINPRUS02:FC<IRnvSessionParams> = ( { renuevo } ) => {

    const { infoPrograma } = useInicializaContext();
    const { session, webconf, proxyct, assetsr } = useRenuevo({renuevo});

    const [ rnvModalSINPRUS02, contextModalSINPRUS02 ] = Modal.useModal();
    const [ rnvNotifSINPRUS02, contextNotifSINPRUS02 ] = notification.useNotification();
 
    console.log(infoPrograma);
    
    const version = import.meta.env.VITE_APP_VERSION;
    const prod = import.meta.env.PROD;
    console.log(prod)
    const mode: I_RnvMode = prod ? "prod" : "devp";
    console.log(import.meta.env.DEV)
    if (import.meta.env.DEV) {
        session.KeyTokenCore = import.meta.env.VITE_TOKEN;
        webconf.web_server[0].path = "https://cdevrenuevows.diaconia.bo/DiaconiaWsdlNetServices";
        webconf.web_server[1].path = "https://cdevrenuevoms.diaconia.bo/";

        // session.UsuarioADCore = "carlos.flores";
        // session.CodigoClienteCore = "784663";

        session.UsuarioADCore = "avelardo.segales";
        session.CodigoClienteCore = "330";
        session.CodigoPerfilCore = "999";
        session.CodigoCargoCore = "87";
    }
    return (
      <>
        <ConfigProvider locale={ESes}>
          <QueryClientProvider client={clientSINPRUS02}>
            <RenuevoProvider
              params={{
                session,
                webconf,
                proxyct,
                assetsr,
                modl_cx: rnvModalSINPRUS02,
                notf_cx: rnvNotifSINPRUS02,
                mode_dyn: mode,
                mode_dev: mode,
              }}
            >
              <RnvLayout
                HeadChildrens={
                  <RnvHeader
                    rnv_level1={infoPrograma.modulo}
                    rnv_level2={infoPrograma.subModulo}
                    rnv_Title={infoPrograma.programa}
                    rnv_v_progra={version}
                    />
                  }
                  BodyChildrens={
                    <AppRnvProvider>
                      <AppRnv />
                  </AppRnvProvider>
                }
                FootChildrens={<RnvFooter />}
                />
            </RenuevoProvider>
          </QueryClientProvider>
          {contextModalSINPRUS02}
          {contextNotifSINPRUS02}
        </ConfigProvider>
      </>
    );
}
