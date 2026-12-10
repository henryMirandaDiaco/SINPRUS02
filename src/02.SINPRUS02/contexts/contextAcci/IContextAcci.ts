import { I_AUTO_PARAM } from "../../../01.dynasty/interfaces";
import { I_DATA_PERF_APRO, I_DATA_SOLI_PERF } from "../../interfaces/I_SINPRUS02";

export interface I_AcciContext {
    PARA_ACCI: I_ParaAcci; 
    METO_ACCI: I_MetoAcci;  
}

export interface I_ParaAcci {
    SINPRUS02_MUTA_AUTO_SOLI_PERF_isPending: boolean;
    SINPRUS02_MUTA_SOLI_PERF_isPending: boolean;
    formRef01: React.MutableRefObject<any>;
}

export interface I_MetoAcci {
    onAproSoliPerf: (record: I_DATA_SOLI_PERF) => void; 
    onAutoSoliPerf: (record: I_DATA_SOLI_PERF | null, AUTO_PARA: I_AUTO_PARAM[], COMI_AUTO: number, onChangeState: () => void) => void; 
    onBajaPerfSoli: (record: I_DATA_PERF_APRO) => void; 
    onDeleSoliPerf: (record: I_DATA_SOLI_PERF) => void; 
    onEditSoliPerf: () => void;
    onRechSoliPerf: (record: I_DATA_SOLI_PERF, PRMT_OBSE_RECHA: string) => void; 
    onRegiSoliPerf: () => void; 
    onSendSoliPerf: (record: I_DATA_SOLI_PERF) => void ;
}
