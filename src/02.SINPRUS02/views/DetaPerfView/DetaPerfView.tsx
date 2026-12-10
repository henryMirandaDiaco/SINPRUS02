import { useContext } from "react";
import { RnvView } from "../../../01.dynasty/components/UI/templates";
import { ContextAccion } from "../../contexts/contextAcci/ContextAcci";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";
import { FormPerf } from "../../components/organisms/FormPerf/FormPerf";

export const DetaPerfView = () => {
    const { PARA_ACCI: { formRef01, SINPRUS02_MUTA_SOLI_PERF_isPending } } = useContext( ContextAccion );
    const { EventSINPRUS02: { onNavigateView } } = useContext(AppRnvContext)

    return (
        <RnvView 
            rnv_loadingLayoutForm={SINPRUS02_MUTA_SOLI_PERF_isPending}
            rnv_titleLayoutForm="Detalle de Perfil" 
            rnv_typeEventLayoutForm={ "rnv_info" } 
            rnv_TextBtnCanc="Cancelar"
            rnv_onCancelLayoutForm={() => onNavigateView(0, 'listSoli', 'view') } 
        >
            <FormPerf formRef01={formRef01} />
        </RnvView>
    )
}
