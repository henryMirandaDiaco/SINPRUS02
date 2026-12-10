import { createContext } from "react";
import { I_AppRnvState, I_DATA_CARG, I_DATA_MODU, I_DATA_PERF, I_DATA_PERF_APRO, I_DATA_SIST, I_DATA_SOLI_PERF, I_Perf, I_StateSoliPerf, I_TiposSoliPerf } from "../../interfaces/I_SINPRUS02";

export type T_StateContextProps = {
    StateSINPRUS02: I_AppRnvState;
    EventSINPRUS02: {
        onNavigateView: ( view: number, action: I_StateSoliPerf, tipoSoli: I_TiposSoliPerf ) => void;
        setDataCarg: ( dataMaesPerf: I_DATA_CARG ) => void;
        setTipoSoliPerf: ( tipoSoliPerf: number, action: I_StateSoliPerf ) => void;
        onSetDataAcce: ( LIST_ACCE_SIN: I_DATA_MODU[], perf: string, exis: number, sist: number ) => void;
        onSeleAccePerf: ( keyModu: string, keySubm: string, keyProg:string, check: boolean, sist: number, nive: number ) => void;
        onSetDataSist: ( LIST_SIRO_SIN: I_DATA_SIST[], sist: number ) => void;
        onSeleSistPerf: ( keySist: string, keyRole: string, check: boolean, sist: number, nive: number ) => void;
        onSetterState: () => void;
        setEditSoliPerf: ( dataSoliPerf: I_DATA_SOLI_PERF ) => void;
        setDataSistEdit: ( keysSelect: string[], sist: number ) => void;
        setDataPerf: ( perf: I_Perf | null ) => void;
        setPerf: ( perf: I_DATA_PERF_APRO | null ) => void;
        setDataAccePef: (LIST_ACCE_SIN: string[], perf: string, exis: number, sist: number) => void;
        resetAcceActive: ( LIST_ACCE_SIN: string[], sist: number ) => void;
        resetAcceSistCopy: () => void;
        setCopyPerf: ( state: boolean ) => void;
        setDataRoleCopyState: ( roleAcce: I_DATA_PERF, sist: number ) => void;
        setPerfNull: ( stateNull: boolean, sist: number ) => void;
        setPerfAddi: ( stateAddi: boolean, sist: number ) => void;
        setRolePerf: ( perfRole: string, exis: number, sist: number ) => void;
    }
}

export const AppRnvContext = createContext<T_StateContextProps>( {} as T_StateContextProps );