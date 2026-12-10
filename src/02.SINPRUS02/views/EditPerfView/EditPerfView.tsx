import { useContext } from "react";
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext";
import { RnvView } from "../../../01.dynasty/components/UI/templates";
import { FormPerf } from "../../components/organisms/FormPerf/FormPerf";
import { ContextAccion } from "../../contexts/contextAcci/ContextAcci";

export const EditPerfView = () => {
    const { PARA_ACCI: { formRef01, SINPRUS02_MUTA_SOLI_PERF_isPending }, METO_ACCI: { onRegiSoliPerf } } = useContext( ContextAccion );
    const { EventSINPRUS02: { onNavigateView } } = useContext(AppRnvContext)
    
    return (
        <RnvView 
            rnv_loadingLayoutForm={SINPRUS02_MUTA_SOLI_PERF_isPending}
            rnv_titleLayoutForm="Modificacion de Perfil" 
            rnv_typeEventLayoutForm="rnv_regi" 
            rnv_TextBtnSucc="Registrar"
            rnv_TextBtnCanc="Cancelar"
            rnv_onSuccessLayoutForm={ onRegiSoliPerf } 
            rnv_onCancelLayoutForm={() => onNavigateView(0, 'listSoli', 'view') } 
        >
            <FormPerf formRef01={formRef01} />
        </RnvView>
    )
}
