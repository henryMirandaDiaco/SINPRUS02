import { AccesState, I_AppRnvState, I_DATA_CARG, I_DATA_MODU, I_DATA_PERF, I_DATA_PERF_APRO, I_DATA_SIST, I_DATA_SOLI_PERF, I_Perf, I_StateSoliPerf, I_TiposSoliPerf, SisteState } from "../../interfaces/I_SINPRUS02";
import { onSeleAcce, onSetValuAcce } from "../../utils/U_SinAcceSist";
import { onSelectSist } from "../../utils/U_SinSistRole";

const initAcceState: AccesState = {
    dataBckp: [],
    dataPost: [],
    keysSele: [],
    perf: "",
    existent: 1,
    nullPerf: false,
    addiPerf: false,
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

type AppRnvAction = 
| { type: 'navigate',          payload: { view: number, action: I_StateSoliPerf, tipoSoli: I_TiposSoliPerf} }
| { type: 'dataCarg',          payload: { dataMaesPerf: I_DATA_CARG } }
| { type: 'dataTipoSoliPerf',  payload: { tipoSoliPerf: number, action: I_StateSoliPerf } }
| { type: 'setDataAcce',       payload: { LIST_ACCE_SIN: I_DATA_MODU[], perf: string, exis: number, sist: number } }
| { type: 'onSeleAcce',        payload: { keyModu: string, keySubm: string, keyProg:string, check: boolean, sist: number, nive: number } }
| { type: 'onSeleSist',        payload: { keySist: string, keyRole: string, check: boolean, sist: number, nive: number } }
| { type: 'setDataSist',       payload: { LIST_SIRO_SIN: I_DATA_SIST[], sist: number } }
| { type: 'setterData',        payload: { } }
| { type: 'setEditSoliPerf',   payload: { dataSoliPerf: I_DATA_SOLI_PERF } }
| { type: 'setDataSistEdit',   payload: { keysSelect: string[], sist: number } }
| { type: 'setPerf',           payload: { perf: I_Perf | null } }
| { type: 'setPerfModi',       payload: { perf: I_DATA_PERF_APRO | null } }
| { type: 'setDataAccePef',    payload: { LIST_ACCE_SIN: string[], perf: string, exis: number, sist: number } }
| { type: 'resetAcceActive',   payload: { LIST_ACCE_SIN: string[], sist: number } }
| { type: 'resetAcceSistCopy', payload: {} }
| { type: 'setCopyPerf',       payload: { state: boolean } }
| { type: 'setDataRoleCopyState',   payload: { roleAcce: I_DATA_PERF, sist: number } }
| { type: 'setPerfNull',       payload: { stateNull: boolean, sist: number } }
| { type: 'setPerfAddi',       payload: { stateAddi: boolean, sist: number } }
| { type: 'setRolePerf',       payload: { perfRole: string, exis: number, sist: number } }
//| { type: 'setEdiSoliRole',    payload: { roleEdit: boolean, sist: number } }
;

export const appRnvReducer = ( state: I_AppRnvState, action: AppRnvAction ) : I_AppRnvState => {
    switch (action.type) {
        case 'setRolePerf':
            if(action.payload.sist === 3){
                return {
                    ...state,
                    accesNtb: {
                        ...state.accesNtb,
                        perf: action.payload.perfRole,
                        existent: action.payload.exis
                    }
                }
            }
            if(action.payload.sist === 4){
                return {
                    ...state,
                    accesSai: {
                        ...state.accesSai,
                        perf: action.payload.perfRole,
                        existent: action.payload.exis
                    }
                }
            }
            if(action.payload.sist === 17){
                return {
                    ...state,
                    accesRnv: {
                        ...state.accesRnv,
                        perf: action.payload.perfRole,
                        existent: action.payload.exis
                    }
                }
            }
            return state;
        case 'setPerfAddi':
            if(action.payload.sist === 3){
                return {
                    ...state,
                    accesNtb: {
                        ...state.accesNtb,
                        addiPerf: action.payload.stateAddi,
                    }
                }
            }
            if(action.payload.sist === 4){
                return {
                    ...state,
                    accesSai: {
                        ...state.accesSai,
                        addiPerf: action.payload.stateAddi,
                    }
                }
            }
            if(action.payload.sist === 17){
                return {
                    ...state,
                    accesRnv: {
                        ...state.accesRnv,
                        addiPerf: action.payload.stateAddi,
                    }
                }
            }
            return state;
        case 'setPerfNull':
            if(action.payload.sist === 3){
                return {
                    ...state,
                    accesNtb: {
                        ...state.accesNtb,
                        nullPerf: action.payload.stateNull,
                    }
                }
            }
            if(action.payload.sist === 4){
                return {
                    ...state,
                    accesSai: {
                        ...state.accesSai,
                        nullPerf: action.payload.stateNull,
                    }
                }
            }
            if(action.payload.sist === 17){
                return {
                    ...state,
                    accesRnv: {
                        ...state.accesRnv,
                        nullPerf: action.payload.stateNull,
                    }
                }
            }
            return state;
        case 'setCopyPerf':
            return {
                ...state,
                PerfCopy: action.payload.state
            };
        case 'setDataRoleCopyState':
            if(action.payload.sist === 3){
                return {
                    ...state,
                    accesNtb:{
                        ...state.accesNtb,
                        perf: action.payload.roleAcce.abreviacion,
                        existent: action.payload.roleAcce.perfilExistente
                    }
                }
            }
            if(action.payload.sist === 4){
                return {
                    ...state,
                    accesSai:{
                        ...state.accesSai,
                        perf: action.payload.roleAcce.abreviacion,
                        existent: action.payload.roleAcce.perfilExistente
                    }
                }
            }
            if(action.payload.sist === 17){
                return {
                    ...state,
                    accesRnv:{
                        ...state.accesRnv,
                        perf: action.payload.roleAcce.abreviacion,
                        existent: action.payload.roleAcce.perfilExistente
                    }
                }
            };
            return state;
        case 'resetAcceSistCopy':
            return {
                ...state,
                accesNtb: {
                    ...initAcceState,
                },
                accesSai: {
                    ...initAcceState,
                },
                accesRnv: {
                    ...initAcceState,
                },
                SistDomi: {
                    ...initSistState
                },
                SistInte: {
                    ...initSistState
                },
                SistExte: {
                    ...initSistState
                },
                SistRede: {
                    ...initSistState
                }
            };
        case 'resetAcceActive':
            if(action.payload.sist === 3){
                return {
                    ...state,
                    accesNtb:{
                        ...state.accesNtb,
                        keysSele: action.payload.LIST_ACCE_SIN
                    }
                }
            }
            if(action.payload.sist === 4){
                return {
                    ...state,
                    accesSai:{
                        ...state.accesSai,
                        keysSele: action.payload.LIST_ACCE_SIN
                    }
                }
            }
            if(action.payload.sist === 17){
                return {
                    ...state,
                    accesRnv:{
                        ...state.accesRnv,
                        keysSele: action.payload.LIST_ACCE_SIN
                    }
                }
            }
            return state;
        case 'setPerf': 
            return {
                ...state,
                dataSelePerf: action.payload.perf
            };
        case 'setPerfModi': 
            return {
                ...state,
                perf: action.payload.perf
            };
        case 'navigate':
            return {
                ...INIT_STATE,
                action: action.payload.action,
                view: action.payload.view,
                tipoSoli: action.payload.tipoSoli,
            };
        case 'dataCarg':
            return {
                ...state,
                dataMaesPerf: action.payload.dataMaesPerf
            };
        case 'dataTipoSoliPerf':
            return {
                ...state,
                action: action.payload.action,
                tipoSoliPerf: action.payload.tipoSoliPerf
            };
        case 'setDataAcce':
            if( action.payload.sist === 3 ) {
                return {
                    ...state,
                    accesNtb: {
                        ...state.accesNtb,
                        perf: action.payload.perf,
                        existent: action.payload.exis,
                        keysSele: onSetValuAcce(action.payload.LIST_ACCE_SIN),
                        dataBckp: action.payload.LIST_ACCE_SIN
                    }
                };
            }
            if( action.payload.sist === 4 ){
                return {
                    ...state,
                    accesSai: {
                        ...state.accesSai,
                        perf: action.payload.perf,
                        existent: action.payload.exis,
                        keysSele: onSetValuAcce(action.payload.LIST_ACCE_SIN),
                        dataBckp: action.payload.LIST_ACCE_SIN
                    }
                };
            }
            if( action.payload.sist === 17 ){
                return {
                    ...state,
                    accesRnv: {
                        ...state.accesRnv,
                        perf: action.payload.perf,
                        existent: action.payload.exis,
                        keysSele: onSetValuAcce(action.payload.LIST_ACCE_SIN),
                        dataBckp: action.payload.LIST_ACCE_SIN
                    }
                };
            }
            return state;
        case 'setDataAccePef':
            if( action.payload.sist === 3 ){
                return {
                    ...state,
                    accesNtb: {
                        ...state.accesNtb,
                        perf: action.payload.perf,
                        existent: action.payload.exis,
                        keysSele: action.payload.LIST_ACCE_SIN,
                    }
                };
            }
            if( action.payload.sist === 4 ){
                return {
                    ...state,
                    accesSai: {
                        ...state.accesSai,
                        perf: action.payload.perf,
                        existent: action.payload.exis,
                        keysSele: action.payload.LIST_ACCE_SIN,
                    }
                };
            }
            if( action.payload.sist === 17 ){
                return {
                    ...state,
                    accesRnv: {
                        ...state.accesRnv,
                        perf: action.payload.perf,
                        existent: action.payload.exis,
                        keysSele: action.payload.LIST_ACCE_SIN,
                    }
                };
            }
            return state;        
        case 'onSeleAcce':
            if( action.payload.sist === 3 ){
                return {
                    ...state,
                    accesNtb: {
                        ...state.accesNtb,
                        //dataPost: refrAccePost( state.accesNtb.dataBckp, state.accesNtb.keysSele, action.payload.sist, state.accesNtb.perf, "" ),
                        keysSele: onSeleAcce( state.accesNtb.dataBckp, state.accesNtb.keysSele, action.payload.keyModu, action.payload.keySubm, action.payload.keyProg, action.payload.check, action.payload.nive )
                    }
                };
            }
            if( action.payload.sist === 4 ){
                return {
                    ...state,
                    accesSai: {
                        ...state.accesSai,
                        //dataPost: refrAccePost(state.accesSai.dataBckp, state.accesSai.keysSele, action.payload.sist, state.accesSai.perf, ""),
                        keysSele: onSeleAcce( state.accesSai.dataBckp, state.accesSai.keysSele, action.payload.keyModu, action.payload.keySubm, action.payload.keyProg, action.payload.check, action.payload.nive )
                    }
                };
            }
            if( action.payload.sist === 17 ){
                return {
                    ...state,
                    accesRnv: {
                        ...state.accesRnv,
                        //dataPost: refrAccePost(state.accesRnv.dataBckp, state.accesRnv.keysSele, action.payload.sist, state.accesRnv.perf, ""),
                        keysSele: onSeleAcce( state.accesRnv.dataBckp, state.accesRnv.keysSele, action.payload.keyModu, action.payload.keySubm, action.payload.keyProg, action.payload.check, action.payload.nive )
                    }
                };
            }
            return state;        
        case 'setDataSist':
            if( action.payload.sist === 1 ){
                return {
                    ...state,
                    SistDomi: {
                        ...state.SistDomi,
                        dataBckp: action.payload.LIST_SIRO_SIN
                    }
                }
            }
            if( action.payload.sist === 2 ){
                return {
                    ...state,
                    SistInte: {
                        ...state.SistInte,
                        dataBckp: action.payload.LIST_SIRO_SIN
                    }
                }
            }
            if( action.payload.sist === 3 ){
                return {
                    ...state,
                    SistExte: {
                        ...state.SistExte,
                        dataBckp: action.payload.LIST_SIRO_SIN
                    }
                }
            }
            if( action.payload.sist === 4 ){
                return {
                    ...state,
                    SistRede: {
                        ...state.SistRede,
                        dataBckp: action.payload.LIST_SIRO_SIN
                    }
                }
            }
            return state;
        case 'onSeleSist':
            if( action.payload.sist === 1 ){
                return {
                    ...state,
                    SistDomi: {
                        ...state.SistDomi,
                        keysSele: onSelectSist( state.SistDomi.dataBckp, state.SistDomi.keysSele, action.payload.keySist, action.payload.keyRole, action.payload.check, action.payload.nive )
                    }
                }
            }
            if( action.payload.sist === 2 ){
                return {
                    ...state,
                    SistInte: {
                        ...state.SistInte,
                        keysSele: onSelectSist( state.SistInte.dataBckp, state.SistInte.keysSele, action.payload.keySist, action.payload.keyRole, action.payload.check, action.payload.nive )
                    }
                }
            }
            if( action.payload.sist === 3 ){
                return {
                    ...state,
                    SistExte: {
                        ...state.SistExte,
                        keysSele: onSelectSist( state.SistExte.dataBckp, state.SistExte.keysSele, action.payload.keySist, action.payload.keyRole, action.payload.check, action.payload.nive )
                    }
                }
            }
            if( action.payload.sist === 4 ){
                return {
                    ...state,
                    SistRede: {
                        ...state.SistRede,
                        keysSele: onSelectSist( state.SistRede.dataBckp, state.SistRede.keysSele, action.payload.keySist, action.payload.keyRole, action.payload.check, action.payload.nive )
                    }
                }
            }
            return state;        
        case 'setterData':
            return INIT_STATE;
        case 'setEditSoliPerf':
            return {
                ...state,
                dataSoliPerf: action.payload.dataSoliPerf
            };
        case 'setDataSistEdit':
            if( action.payload.sist === 1 ){
                return {
                    ...state,
                    SistDomi: {
                        ...state.SistDomi,
                        keysSele: action.payload.keysSelect
                    }
                }
            }
            if( action.payload.sist === 2 ){
                return {
                    ...state,
                    SistInte: {
                        ...state.SistInte,
                        keysSele: action.payload.keysSelect
                    }
                }
            }
            if( action.payload.sist === 3 ){
                return {
                    ...state,
                    SistExte: {
                        ...state.SistExte,
                        keysSele: action.payload.keysSelect
                    }
                }
            }
            if( action.payload.sist === 4 ){
                return {
                    ...state,
                    SistRede: {
                        ...state.SistRede,
                        keysSele: action.payload.keysSelect
                    }
                }
            }
            return state;
        default:
            return state;
    }
}