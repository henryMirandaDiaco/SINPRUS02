export type I_StateSoliPerf = 'listSoli'| 'creaSoli' | 'editSoli' | 'deleSoli' | 'infoSoli' | 'cancSoli' | 'detaSoli' | 'perfDeta';
export type I_TiposSoliPerf = 'altaPerf' | 'modiPerf' | 'bajaPerf' | 'view';

export interface I_AppRnvState {
    view: number;
    action: I_StateSoliPerf;
    tipoSoli: I_TiposSoliPerf,
    tipoSoliPerf: number;
    dataMaesPerf: I_DATA_CARG | null;
    dataSoliPerf: I_DATA_SOLI_PERF | null;
    dataSelePerf: I_Perf | null;
    PerfCopy: boolean;
    perf: I_DATA_PERF_APRO | null,
    accesNtb: AccesState,
    accesSai: AccesState,
    accesRnv: AccesState,
    SistDomi: SisteState;
    SistInte: SisteState;
    SistExte: SisteState;
    SistRede: SisteState;
}

export interface AccesState {
    keysSele: string[],
    perf: string,
    existent: number,
    dataBckp: I_DATA_MODU[],
    dataPost: any[];
    nullPerf: boolean;
    addiPerf: boolean;
}

export interface SisteState {
    keysSele: string[],
    dataBckp: I_DATA_SIST[],
    dataPost: any[];
}

export interface I_DataSolic {
    tipoPerfil: number;
    nombre: string;
    propietario: number;
    descripcion: string;
}
/********************************************************************************************************************** */
export interface I_DATA_CARG {
    codigoCargo: number;
    nombreCargo: string;
    tipoCargo: string;
    nivelCargo: string;
    cargoSupervisor: I_DATA_CARG_SUPE[];
    solicitudPerfil: I_DATA_SOLI_PERF[];
    perfiles: I_DATA_PERF_APRO[]
}

interface I_DATA_CARG_SUPE {
    descripcionCargo: string;
    descripcionTipoDependencia: string;
}

export interface I_DATA_SOLI_PERF {
    solicitudAutorizacion: boolean;
    cargoPerfil: number;
    cargoPropietario: number;
    codigoPerfilModificar: number;
    descripcionCargoPerfil: string;
    descripcionCargoPropietario: string;
    descripcionEstado: string;
    descripcionPerfil: string;
    descripcionTipoSolicitud: string;
    estado: number;
    fechaSolicitud: string;
    observacion?: string;
    nombrePerfil: string;
    numeroSolicitud: number;
    sistemasRed: I_DATA_SIST_REGIS[]; 
    sistemasExternos: I_DATA_SIST_REGIS[];
    sistemasIntegrados: I_DATA_SIST_REGIS[];
    sistemasDominio: I_DATA_SIST_REGIS[];
    cambiosPerfil: I_DATA_CAMB_PERF[];
    tipoSolicitud: number;
    solicitante: number;
    propietario: number;
    ejecutor: number,
}

export interface I_DATA_CAMB_PERF {
    key: number;
    sistema: string;
    descripcion: string;
    accion: string;
}

export interface I_DATA_SIST_REGIS {
    codigoRol: string;
    codigoSistema: number;
    descripcionNivelSistema: string;
    descripcionRol: string;
    descripcionSistema: string;
    descripcionTipoSistema: string;
    nivelSistema: number;
    tipoSistema: number;
    perfilExistente: number;
    usuarioNb: string;
    codigoPerfil: number;
    accesos: I_ACCE_SOLI[];
}

export interface I_ACCE_SOLI {
    codigoModulo: number;
    codigoPrograma: number;
    codigoRol: string;
    codigoSistema: number;
    codigoSubmodulo: number;
    nombreRol: string;
}

export interface I_DATA_PERF_APRO {
    fechaCreacion: string;
    fechaUltimaModificacion: string;
    codigoPerfil: number;
    nombrePerfil: string;
    descripcionPerfil: string;
    cargoPropietario: number;
    descripcionCargoPropietario: string;
    estadoPropietario: number;
    fechaInicio: string;
    fechaFinal: string;
}
/************************************************* */
export interface I_RosiTable{
    PRMT_CODI_SIST?: number; 
    PRMT_CODI_ROLE?: string;
    PRMT_TIPO_SIST: number;
}
/************************************************* */
export interface I_SOPE_FORM {
    typeForm: 'REGI' | 'EDIC' | 'INFO';
}
/************************************************* */
export interface I_USE_PRMT_LIST_CONC_SIN {
    PRMT_CODI_PREF: number;
    PRMT_CODI_CORR: number;
}

export interface I_DATA_CONC {
    conCampConcCodiIden: number,
    conCampConcPrefConc: number,
    conCampConcCorrConc: number,
    conCampConcDescConc: string;
    conCampConcAbreConc: string | null;
    conCampConcMarcBaja: number;
    conCampConcFechRegi: string;
    conCampConcHoraRegi: string;
    conCampConcUsuaRegi: string;
}
/************************************************* */
export interface I_USE_PRMT_LIST_ROSI_SIN {
    PRMT_CODI_SIST?: number; 
    PRMT_CODI_ROLE?: string;
    PRMT_TIPO_SIST: number;
}

export interface I_DATA_SIST {
    keySist: string;
    codigoSistema: number;
    descripcionNivelSistema: string;
    descripcionSistema: string;
    nivelSistema: number;
    tipoSistema: number;
    descripcionTipoSistema: string;
    estadoSistema: number;
    roles: I_DATA_ROLE[];
}

export interface I_DATA_ROLE {
    keyRole: string;
    keySist: string;
    codigoRol: number;
    descripcionRol: string;
}
/************************************************* */
import { Dayjs } from "dayjs";

export interface I_FILT_SOPE_LIST {
    PRMT_CODI_AGEN: number;
    PRMT_CODI_ESTA: number;
    PRMT_NUME_SOLI: number; 
    PRMT_FECH_INIC: string;
    PRMT_FECH_FINA: string;
    PRMT_CODI_PERF: number;
}

export interface I_FORM_SOPE_FILT{
    FS_ESTA_SOLI: number;
    FI_NUME_SOLI: number;
    FD_RANG_SOLI: Dayjs[];
}
/************************************************* */
export interface I_DATA_MODU {
    keyModu: string;
    activo: number;
    codigoModulo: number;
    descripcionModulo: string;
    submodulos: I_DATA_SUBM[];
}

export interface I_DATA_SUBM {
    keyModu: string;
    keySubm: string;
    activo: number;
    codigoModulo: number;
    codigoSubmodulo: number; 
    descripcionSubmodulo: string;
    programas: I_DATA_PROG[];
}

export interface I_DATA_PROG {
    keyModu: string;
    keySubm: string;
    keyProg: string;
    activo: number;
    codigoPrograma: number; 
    descripcionPrograma: string;
}
/************************************************* */
export interface I_USE_LIST_ACCE_RNV {
    PRMT_CODI_PERF: number; 
    PRMT_CODI_SIST: number; 
    PRMT_CODI_MODU: number; 
    PRMT_CODI_SUBM: number;
}
/************************************************* */
export interface I_USE_LIST_ACCE_IFX {
    PRMT_USER: string;
    PRMT_CODI_SIST: number; 
    PRMT_CODI_MODU: number;
    PRMT_CODI_SUBM: number;
}
/************************************************* */
export interface I_DATA_PERF {
    id: number ;
    abreviacion: string ;
    nombre: string ;
    perfilExistente: number;
}

/************************************************* */
export interface I_USE_LIST_PERF {
    PRMT_TYPE_SIST: number;
}
/************************************************* */
export interface I_LIST_PROP {
    codigoUnidad: number;
    descripcionUnidad: string;
    codigoCargo: number;
    nombreCargo: string;
    abreviacionCargo: string | null;
    codigoNivelCargo: number;
    descripcionNivelCargo: string;
    codigoTipoCargo: number;
    descripcionTipoCargo: string;
    codigoTipoDependencia: number;
    descripcionTipoDependencia: string | null;
    activo: number;
    cargos: null;
}

export interface I_PostSoliPerf {
    SolicitudPerfil: {
        sinSopeRegiNumeSoli: number;
        sinSopeRegiNombPerf: string;
        sinSopeRegiDescPerf: string;
        sinSopeRegiCocaProp: number;
        sinSopeRegiCocaPerf: number;
        sinSopeRegiEstaSoli: number;
        sinSopeRegiTipoSoli: number;
        sinSopeRegiCodiPerf: number;
        sinSopeRegiMarcBaja: number;
        sinSopeRegiObsePerf?: string | null;
        sinSopeRegiUsuaRegi: string;
    };
    Sistemas: I_SistPost[];
    Accesos: I_PostDataAcce[];
}

export interface I_SistPost {
    sinSosiRegiCodiSist: number;
    sinSosiRegiCodiRole: string;
    sinSosiRegiRegiExis: number;
    sinSosiRegiUsuaNetb: string;
}

export interface I_PostDataAcce {
    CodigoSistema: number;
    CodigoRol: string;
    NombreRol: string;
    CodigoModulo: number;
    CodigoSubmodulo: number;
    CodigoPrograma: number;
}

export interface I_DataAcceSoli {
    codigoSistema: number;
    codigoRol: string;
    nombreRol: string;
    codigoModulo: number;
    codigoSubmodulo: number;
    codigoPrograma: number;
}


export interface I_Perf {
    codigoAsignacion: number | null;
    codigoCliente: number | null;
    estadoProcesoAsignacion: number | null;
    descripcionEstadoProcesoAsignacion: string | null;
    fechaCreacion: string;
    fechaUltimaModificacion: string;
    codigoPerfil: number;
    nombrePerfil: string;
    descripcionPerfil: string;
    cargoPropietario: number;
    descripcionCargoPropietario: string;
    estadoPropietario: number;
    fechaInicio: string | null;
    fechaFinal: string | null;
    cargosAsignados: I_CargoAsignado[];
    sistemasDominio: I_DATA_SIST_REGIS[];
    sistemasIntegrados: I_DATA_SIST_REGIS[];
    sistemasExternos: I_DATA_SIST_REGIS[];
    sistemasRed: I_DATA_SIST_REGIS[];
}

interface I_CargoAsignado {
    codigoPerfil: number;
    codigoCargo: number;
    nombreCargo: string;
    abreviacionCargo: string | null;
    codigoUnidadCargo: number;
    unidadCargo: string;
    codigoNivelCargo: number;
    nivelCargo: string;
    codigoTipoCargo: number;
    tipoCargo: string;
    activo: number;
}

/*************FORM_INTERFACES*************************************************************** */

export interface I_FormSoliPerf {
    PRMT_TIPO_PERF: number;
    PRMT_CODI_PROP: number;
    PRMT_NOMB_SOPE: string;
    PRMT_DETA_SOPE: string;
}

export interface I_FormRoleAcce {
    PRMT_ABRE_ROLE: string;
    PRMT_NOMB_ROLE: string;
}

export interface I_Pagi_Busq {
    page: number;      // Página actual (normalmente base 1; si tu API usa base 0, envía page - 1)
    pageSize: number;
}

/****************************************** */
export interface I_SistAcce {
    activo: number,
    tipoSistema: number,
    descripcionTipoSistema: string,
    nivelSistema: number,
    descripcionNivelSistema: string,
    codigoSistema: number,
    descripcionSistema: string,
    keySist: string,
    roles: I_SistAcceRole[]
}

export interface I_SistAcceRole {
    codigoSistema: number,
    codigoRol: number,
    descripcionRol: string,
    esComun: number,
    keyRole: string,
    keySist: string,
    perfilesPresentes: null,
    activo: number,
    marca: number
}

export interface I_AcceSistInte {
    codigoRol: string | null;
    modulos: I_AcceSistInteModu[];
}

export interface I_AcceSistInteModu {
    activo: number;
    codigoModulo: number;
    keyModu: string;
    descripcionModulo: string;
    submodulos: I_AcceSistInteSubm[]
}
export interface I_AcceSistInteSubm {
    activo: number;
    codigoModulo: number;
    keyModu: string;
    keySubm: string;
    codigoSubmodulo: number;
    descripcionSubmodulo: string;
    programas: I_AcceSistInteProg[]
}
export interface I_AcceSistInteProg {
    activo: number;
    codigoPrograma: number;
    keyModu: string;
    keySubm: string;
    keyProg: string;
    descripcionPrograma: string;
}


