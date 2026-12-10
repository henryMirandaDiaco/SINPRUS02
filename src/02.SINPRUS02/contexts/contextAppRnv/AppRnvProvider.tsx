import { FC, useReducer } from "react"
import { AccesState, I_AppRnvState, I_DATA_CARG, I_DATA_MODU, I_DATA_PERF, I_DATA_PERF_APRO, I_DATA_SIST, I_DATA_SOLI_PERF, I_Perf, I_StateSoliPerf, I_TiposSoliPerf, SisteState } from "../../interfaces/I_SINPRUS02"
import { AppRnvContext } from "./AppRnvContext"
import { appRnvReducer } from "./AppRnvReducer"

interface I_AppRnvProvider {
    children: JSX.Element | JSX.Element[]
}

const initAcceState: AccesState = {
    dataBckp: [],
    dataPost: [],
    keysSele: [],
    perf: "",
    existent: 1,
    nullPerf: false,
    addiPerf: false
}

const initSistState: SisteState = {
    dataBckp: [],
    dataPost: [],
    keysSele: [],
}

const INIT_STATE: I_AppRnvState = {
    view: 0,
    tipoSoliPerf: 1,
    action: 'listSoli',
    tipoSoli: 'view',
    dataMaesPerf: null,
    dataSoliPerf: null,
    dataSelePerf: null,
    PerfCopy: false,
    perf: null,
    accesNtb: initAcceState,
    accesSai: initAcceState,
    accesRnv: initAcceState,
    SistDomi: initSistState,
    SistInte: initSistState,
    SistExte: initSistState,
    SistRede: initSistState
}


export const AppRnvProvider:FC<I_AppRnvProvider> = ({ children }) => {

    const [ StateSINPRUS02, dispatch ] = useReducer( appRnvReducer, INIT_STATE )

    const onNavigateView = ( view: number, action: I_StateSoliPerf, tipoSoli: I_TiposSoliPerf ) => {
        dispatch( { type: "navigate", payload: { view, action, tipoSoli } } )
    }

    const setDataCarg = ( dataMaesPerf: I_DATA_CARG ) => {
        dispatch( { type: "dataCarg", payload: { dataMaesPerf } } )
    }

    const setTipoSoliPerf = ( tipoSoliPerf: number, action: I_StateSoliPerf ) => {
        dispatch( { type: "dataTipoSoliPerf", payload: { tipoSoliPerf, action } } )
    }

    const onSetDataAcce = ( LIST_ACCE_SIN: I_DATA_MODU[], perf: string, exis: number, sist: number ) => {
        dispatch( { type: "setDataAcce", payload: { LIST_ACCE_SIN, perf, exis, sist } } )
    }

    const onSeleAccePerf = ( keyModu: string, keySubm: string, keyProg:string, check: boolean, sist: number, nive: number ) => {
        dispatch( { type: "onSeleAcce", payload: { keyModu, keySubm, keyProg, check, sist, nive } } )
    }

    const onSeleSistPerf = ( keySist: string, keyRole: string, check: boolean, sist: number, nive: number ) => {
        dispatch( { type: "onSeleSist", payload: { keySist, keyRole, check, sist, nive } } )
    }

    const onSetDataSist = ( LIST_SIRO_SIN: I_DATA_SIST[], sist: number ) => {
        dispatch( { type: "setDataSist", payload: { LIST_SIRO_SIN, sist } } )
    }

    const onSetterState = () => {
        dispatch( { type: "setterData", payload: { } } )
    }

    const setEditSoliPerf = ( dataSoliPerf: I_DATA_SOLI_PERF ) => {
        dispatch( { type: "setEditSoliPerf", payload: { dataSoliPerf } } )
    }

    const setDataSistEdit = ( keysSelect: string[], sist: number ) => {
        dispatch( { type: "setDataSistEdit", payload: { keysSelect, sist } } )
    }

    const setDataPerf = ( perf: I_Perf | null ) => {
        dispatch( { type: "setPerf" , payload: { perf } } )
    }

    const setPerf = ( perf: I_DATA_PERF_APRO | null ) => {
        dispatch( { type: "setPerfModi", payload: { perf } } )
    }

    const setDataAccePef = (LIST_ACCE_SIN: string[], perf: string, exis: number, sist: number) => {
        dispatch( { type: "setDataAccePef", payload: { LIST_ACCE_SIN, perf, exis, sist } } )
    }

    const resetAcceActive = ( LIST_ACCE_SIN: string[], sist: number ) => {
        dispatch( { type: "resetAcceActive", payload: { LIST_ACCE_SIN, sist } } )
    }

    const resetAcceSistCopy = () => {
        dispatch( { type: "resetAcceSistCopy", payload: { } } )
    }

    const setCopyPerf = ( state: boolean ) => {
        dispatch( { type: "setCopyPerf", payload: { state } } )
    }

    const setDataRoleCopyState = ( roleAcce: I_DATA_PERF, sist: number ) => {
        dispatch( { type: 'setDataRoleCopyState', payload: { roleAcce, sist } } )
    }

    const setPerfNull = ( stateNull: boolean, sist: number ) => {
        dispatch({ type: 'setPerfNull', payload: { stateNull, sist } })
    }

    const setPerfAddi = ( stateAddi: boolean, sist: number ) => {
        dispatch({ type: 'setPerfAddi', payload: { stateAddi, sist } })
    }

    const setRolePerf = ( perfRole: string, exis: number, sist: number ) => {
        dispatch({ type: "setRolePerf", payload: { perfRole, exis, sist } })
    }

    return (
        <AppRnvContext.Provider value={ 
            { 
                StateSINPRUS02, 
                EventSINPRUS02: { 
                    onNavigateView, 
                    setDataCarg,
                    setTipoSoliPerf,
                    onSetDataAcce,
                    onSeleAccePerf,
                    onSeleSistPerf,
                    onSetDataSist,
                    onSetterState,
                    setEditSoliPerf,
                    setDataSistEdit,
                    setDataPerf,
                    setPerf,
                    setDataAccePef,
                    resetAcceActive,
                    resetAcceSistCopy,
                    setCopyPerf,
                    setDataRoleCopyState,
                    setPerfNull,
                    setPerfAddi,
                    setRolePerf
                } 
            } } >
            {children}
        </AppRnvContext.Provider>
    )
}