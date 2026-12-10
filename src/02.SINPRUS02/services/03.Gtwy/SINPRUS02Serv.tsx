import axios, { AxiosResponse } from "axios";
import { ApiServSINPRUS02 } from "../ApiServSINPRUS02";
import { useTransProxy } from "../../../01.dynasty/hooks/00.Dyna";
import { useContext } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { I_PostSoliPerf } from "../../interfaces/I_SINPRUS02";

const PathsRenuevoMServices = {
    "GET_ListSolicitudesPerfiles": {
        PATH_PROXY: "/api/01.ControlAccessos/Api01SeguridadInformacion/_@GET_ListSolicitudesPerfiles",
        PATH: "/00.Gtwy.03/03/503/01/01/_@GET_ListSolicitudesPerfiles",
        METODO: "_@GET_ListSolicitudesPerfiles",
        ALIAS: "GET_ListSolicitudesPerfiles",
    },
    "GET_ListSuperioresCargo": {
        PATH_PROXY: "/api/01.ControlAccessos/Api01SeguridadInformacion/_@GET_ListSuperioresCargo",
        PATH: "/00.Gtwy.03/03/503/01/01/_@GET_ListSuperioresCargo",
        METODO: "_@GET_ListSuperioresCargo",
        ALIAS: "GET_ListSuperioresCargo",
    },
    "GET_ListSistemasRoles": { 
        PATH_PROXY: "/api/01.ControlAccessos/Api02SeguridadInformacion/_@GET_ListSistemasRoles",
        PATH: "/00.Gtwy.03/03/503/01/02/_@GET_ListSistemasRoles",
        METODO: "_@GET_ListSistemasRoles",
        ALIAS: "GET_ListSistemasRoles",
    },
    "GET_ListPerfilesPorSistema": {
        PATH_PROXY: "/api/01.ControlAccessos/Api02SeguridadInformacion/_@GET_ListPerfilesPorSistema",
        PATH: "/00.Gtwy.03/03/503/01/02/_@GET_ListPerfilesPorSistema",
        METODO: "_@GET_ListPerfilesPorSistema",
        ALIAS: "GET_ListPerfilesPorSistema"
    },    
    "GET_ListAccesosRenuevo" : {
        PATH_PROXY: "/api/01.ControlAccessos/Api02SeguridadInformacion/_@GET_ListAccesosRenuevo",
        PATH: "/00.Gtwy.03/03/503/01/02/_@GET_ListAccesosRenuevo",
        METODO: "_@GET_ListAccesosRenuevo",
        ALIAS: "GET_ListAccesosRenuevo",
    },
    "GET_ListSolicitudAccesos" : {
        PATH_PROXY: "/api/01.ControlAccessos/Api02SeguridadInformacion/_@GET_ListSolicitudAccesos",
        PATH: "/00.Gtwy.03/03/503/01/02/_@GET_ListSolicitudAccesos",
        METODO: "_@GET_ListSolicitudAccesos",
        ALIAS: "GET_ListSolicitudAccesos",
    },
    "POST_RegiSolicitudPerfil":{
        PATH_PROXY: "/api/01.ControlAccessos/Api01SeguridadInformacion/_@POST_RegiSolicitudPerfil",
        PATH: "/00.Gtwy.03/03/503/01/01/_@POST_RegiSolicitudPerfil",
        METODO: "_@POST_RegiSolicitudPerfil",
        ALIAS: "POST_RegiSolicitudPerfil",
    },
    "GET_ListPerfiles": {
        PATH_PROXY: "/api/01.ControlAccessos/Api01SeguridadInformacion/_@GET_ListPerfilesUsuario",
        PATH: "/00.Gtwy.03/03/503/01/03/_@GET_ListPerfiles",
        METODO: "_@GET_ListPerfiles",
        ALIAS: "GET_ListPerfiles",
    },
    "GET_ListAccesosPerfiles": {
        PATH_PROXY: "/api/01.ControlAccessos/Api03SeguridadInformacion/_@GET_ListAccesosPerfiles",
        PATH: "/00.Gtwy.03/03/503/01/03/_@GET_ListAccesosPerfiles",
        METODO: "_@GET_ListAccesosPerfiles",
        ALIAS: "GET_ListAccesosPerfiles",
    },
    "GET_ListadoVerificacionUsuario": {
        PATH_PROXY: "",
        PATH: "/00.Gtwy.03/03/503/01/02/_@GET_ListadoVerificacionUsuario",
        METODO: "_@GET_ListadoVerificacionUsuario",
        ALIAS: "GET_ListadoVerificacionUsuario",
    }
}
//&UsuarioNetbank=ZZZ
export const SINPRUS02Serv = () => {

    const { mode_dev } = useContext(RenuevoContext)
    const { MSDiaconiaSINPRUS02 } = ApiServSINPRUS02();
    const { rnvProxyPetition } = useTransProxy();

    interface I_SINPRUS02_GET_SOPE_LIST {
        PRMT_CODI_AGEN: number;
        PRMT_CODI_ESTA: number;
        PRMT_NUME_SOLI: number;
        PRMT_FECH_INIC: string;
        PRMT_FECH_FINA: string;
        PRMT_CODI_PERF: number;
    }
    const SINPRUS02_GET_SOPE_LIST = async ({ PRMT_CODI_AGEN, PRMT_CODI_ESTA, PRMT_FECH_INIC, PRMT_FECH_FINA, PRMT_NUME_SOLI, PRMT_CODI_PERF }: I_SINPRUS02_GET_SOPE_LIST ): Promise<AxiosResponse> => {
        try {
            const { METODO, PATH } = PathsRenuevoMServices.GET_ListSolicitudesPerfiles;
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&CodigoAgenda=${PRMT_CODI_AGEN}&Estado=${PRMT_CODI_ESTA}&NumeroSolicitud=${PRMT_NUME_SOLI}&FechaInicial=${PRMT_FECH_INIC}&FechaFinal=${PRMT_FECH_FINA}&CodigoPerfilRenuevo=${PRMT_CODI_PERF}`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw error;
            } else {
                throw new Error("Se encontro otro error critico diferente");
            }
        }
    }
    interface I_SINPRUS02_GET_PROP_LIST {
        PRMT_CODI_CARG: number;
    }
    const SINPRUS02_GET_PROP_LIST = async ({ PRMT_CODI_CARG }: I_SINPRUS02_GET_PROP_LIST ): Promise<AxiosResponse> => {
        try {
            const { METODO, PATH } = PathsRenuevoMServices.GET_ListSuperioresCargo;
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&CodigoCargo=${PRMT_CODI_CARG}&Propietario=1`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw error;
            } else {
                throw new Error("Se encontro otro error critico diferente");
            }
        }
    }
    interface I_SINPRUS02_GET_SIRO_LIST {
        PRMT_CODI_SIST?: number; 
        PRMT_CODI_ROLE?: string;
        PRMT_TIPO_SIST: number;
    }
    const SINPRUS02_GET_SIRO_LIST = async ({ PRMT_CODI_SIST, PRMT_CODI_ROLE, PRMT_TIPO_SIST }: I_SINPRUS02_GET_SIRO_LIST ): Promise<AxiosResponse> => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListSistemasRoles;
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&CodigoSistema=${PRMT_CODI_SIST}&CodigoRol=${PRMT_CODI_ROLE}&TipoSistema=${PRMT_TIPO_SIST}`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw error;
            } else {
                throw new Error("Se encontro otro error critico diferente");
            }
        }
    }
    interface I_SINPRUS02_GET_PERF_LIST {
        PRMT_CODI_SIST?: number; 
    }
    const SINPRUS02_GET_PERF_LIST = async ({ PRMT_CODI_SIST }: I_SINPRUS02_GET_PERF_LIST ): Promise<AxiosResponse> => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListPerfilesPorSistema
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&Sistema=${PRMT_CODI_SIST}`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw error;
            } else {
                throw new Error("Se encontro otro error critico diferente");
            }
        }
    }
    interface I_SINPRUS02_GET_LIST_ACCE_RNV {
        PRMT_CODI_PERF: number, 
        PRMT_CODI_SIST: number; 
        PRMT_CODI_MODU: number; 
        PRMT_CODI_SUBM: number;
    }

    const SINPRUS02_GET_LIST_ACCE_RNV = async ( { PRMT_CODI_PERF, PRMT_CODI_SIST, PRMT_CODI_MODU, PRMT_CODI_SUBM } : I_SINPRUS02_GET_LIST_ACCE_RNV ): Promise<AxiosResponse> => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListAccesosRenuevo
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&CodigoPerfil=${PRMT_CODI_PERF}&Sistema=${PRMT_CODI_SIST}&Modulo=${PRMT_CODI_MODU}&Submodulo=${PRMT_CODI_SUBM}`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw error;
            } else {
                throw new Error("Se encontro otro error critico diferente");
            }
        }
    }
    interface I_SINPRUS02_POST_SOLI_PERF {
        BODY_POST: I_PostSoliPerf
    }
    const SINPRUS02_POST_SOLI_PERF = async ( { BODY_POST }: I_SINPRUS02_POST_SOLI_PERF ) => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.POST_RegiSolicitudPerfil
            const { SolicitudPerfil, Sistemas, Accesos } = BODY_POST
            const response = await rnvProxyPetition( mode_dev, 1, "POST", MSDiaconiaSINPRUS02, PATH, { Metodo: METODO,  SolicitudPerfil: SolicitudPerfil,  Sistemas: Sistemas,  Accesos: Accesos})
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if (axios.isAxiosError(error)) {
                throw error;
            } else {
                throw new Error("Se encontro otro error critico diferente");
            }
        }
    }
    interface I_SINPRUS02_GET_LIST_ACCE_SOLI {
        PRMT_NUME_SOLI: number;
    }    
    const SINPRUS02_GET_LIST_ACCE_SOLI = async ( { PRMT_NUME_SOLI }: I_SINPRUS02_GET_LIST_ACCE_SOLI ) => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListSolicitudAccesos
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&Modulo=0&Submodulo=0&NumeroSolicitud=${PRMT_NUME_SOLI}`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if(axios.isAxiosError(error)){
                throw error;
            }else{
                throw new Error("Se encontro otro error critico diferente")
            }
        }
    }
    interface I_SINPRUS02_GET_LIST_PERF {
        PRMT_CODI_PERF: number;
    }    
    const SINPRUS02_GET_LIST_PERF = async ( { PRMT_CODI_PERF }: I_SINPRUS02_GET_LIST_PERF ) => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListPerfiles
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&CodigoPerfil=${PRMT_CODI_PERF}`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if(axios.isAxiosError(error)){
                throw error;
            }else{
                throw new Error("Se encontro otro error critico diferente")
            }
        }
    }
    interface I_SINPRUS02_GET_LIST_ACCE_PERF {
        PRMT_CODI_MODU: number;
        PRMT_CODI_SUBM: number;
        PRTM_CODI_PERF: number;
    }
    const SINPRUS02_GET_LIST_ACCE_PERF = async ( { PRMT_CODI_MODU, PRMT_CODI_SUBM, PRTM_CODI_PERF }: I_SINPRUS02_GET_LIST_ACCE_PERF ) => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListAccesosPerfiles
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&Modulo=${PRMT_CODI_MODU}&Submodulo=${PRMT_CODI_SUBM}&CodigoPerfil=${PRTM_CODI_PERF}`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if(axios.isAxiosError(error)){
                throw error;
            }else{
                throw new Error("Se encontro otro error critico diferente")
            }
        }
    }
    interface I_SINPRUS02_GET_VERI_USER {
        PRMT_USER_ABRE: string;
    }
    const SINPRUS02_GET_VERI_USER = async ({ PRMT_USER_ABRE }: I_SINPRUS02_GET_VERI_USER) => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListadoVerificacionUsuario
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&UsuarioNetbank=${PRMT_USER_ABRE}`, {} )
            if( !response ) throw new Error("Se encontro otro error critico diferente al consumir el servicio.");
            return response
        } catch (error) {
            if(axios.isAxiosError(error)){
                throw error;
            }else{
                throw new Error("Se encontro otro error critico diferente")
            }
        }
    }

    return {
        SINPRUS02_GET_SOPE_LIST,
        SINPRUS02_GET_PROP_LIST,
        SINPRUS02_GET_SIRO_LIST,
        SINPRUS02_GET_PERF_LIST,
        SINPRUS02_GET_LIST_ACCE_RNV,
        SINPRUS02_POST_SOLI_PERF,
        SINPRUS02_GET_LIST_ACCE_SOLI,
        SINPRUS02_GET_LIST_PERF,
        SINPRUS02_GET_LIST_ACCE_PERF,
        SINPRUS02_GET_VERI_USER
    }
}
