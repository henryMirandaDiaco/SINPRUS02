import { useContext } from "react"
import { RnvView } from "../../../01.dynasty/components/UI/templates"
import { FormSoliPerf } from "../../components/organisms/FormSoliPerf/FormSoliPerf"
import { AppRnvContext } from "../../contexts/contextAppRnv/AppRnvContext"
import { ContextAccion } from "../../contexts/contextAcci/ContextAcci"

export const DetaSoliPerfView = () => {
    const { PARA_ACCI: { formRef01, SINPRUS02_MUTA_SOLI_PERF_isPending } } = useContext( ContextAccion );
    const { EventSINPRUS02: { onNavigateView } } = useContext(AppRnvContext)

    return (
        <RnvView 
            rnv_loadingLayoutForm={SINPRUS02_MUTA_SOLI_PERF_isPending}
            rnv_titleLayoutForm="Detalle de Solicitud" 
            rnv_typeEventLayoutForm={ "rnv_info" } 
            rnv_TextBtnCanc="Cancelar"
            rnv_onCancelLayoutForm={() => onNavigateView(0, 'listSoli', 'view') } 
        >
            <FormSoliPerf formRef01={formRef01} />
        </RnvView>
    )
}
