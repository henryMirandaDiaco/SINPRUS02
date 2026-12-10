import { useContext } from "react"
import { ListSoliPerfView } from "./ListSoliPerfView/ListSoliPerfView";
import { CreaSoliPerfView } from "./CreaSoliPerfView/CreaSoliPerfView";
import { EditSoliPerfView } from "./EditSoliPerView/EditSoliPerfView";
import { InfoSoliPerfView } from "./InfoSoliPerfView/InfoSoliPerfView";
import { DetaSoliPerfView } from "./DetaSoliPerfView/DetaSoliPerfView";
import { EditPerfView } from "./EditPerfView/EditPerfView";
import { DelePerfView } from "./DelePerfView/DelePerfView";
import { useAcciSoliPerf } from "../hooks";
import { ProviderAcci } from "../contexts/contextAcci/ProviderAcci";
import { AppRnvContext } from "../contexts/contextAppRnv/AppRnvContext";
import { DetaPerfView } from "./DetaPerfView/DetaPerfView";

export const AppRnv = () => {

    const { StateSINPRUS02 } = useContext( AppRnvContext );
    const { SINPRUS02_MUTA_AUTO_SOLI_PERF_isPending, SINPRUS02_MUTA_SOLI_PERF_isPending, formRef01, onAproSoliPerf, onAutoSoliPerf, onBajaPerfSoli, onDeleSoliPerf, onEditSoliPerf, onRechSoliPerf, onRegiSoliPerf, onSendSoliPerf } = useAcciSoliPerf();

    return (
        <>
            <ProviderAcci acciHook={ { PARA_ACCI: { SINPRUS02_MUTA_AUTO_SOLI_PERF_isPending, SINPRUS02_MUTA_SOLI_PERF_isPending, formRef01 }, METO_ACCI: { onAproSoliPerf, onAutoSoliPerf, onBajaPerfSoli, onDeleSoliPerf, onEditSoliPerf, onRechSoliPerf, onRegiSoliPerf, onSendSoliPerf } } } >
                {
                    [
                        <ListSoliPerfView/>,
                        <CreaSoliPerfView/>,
                        <EditSoliPerfView/>,
                        <InfoSoliPerfView/>,
                        <DetaSoliPerfView/>,
                        <EditPerfView/>,
                        <DelePerfView/>,
                        <DetaPerfView/>
                    ]
                    [StateSINPRUS02?.view ?? 0] ?? <ListSoliPerfView/>
                }
            </ProviderAcci>
        </>
    )
}
