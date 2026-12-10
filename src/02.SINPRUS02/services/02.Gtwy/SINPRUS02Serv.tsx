import { useContext } from "react";
import { RenuevoContext } from "../../../01.dynasty/context";
import { ApiServSINPRUS02 } from "../ApiServSINPRUS02";
import { useTransProxy } from "../../../01.dynasty/hooks/00.Dyna";
import { I_DataAcceSoli } from "../../interfaces/I_SINPRUS02";
import axios from "axios";

const PathsRenuevoMServices = {
    "GET_ListAccesosUsuarios": {
        PATH_PROXY: "/api/02.Parametros/Api02SeguridadInformacion/_@GET_ListAccesosUsuarios",
        PATH: "/00.Gtwy.02/02/503/02/02/_@GET_ListAccesosUsuarios",
        METODO: "_@GET_ListAccesosUsuarios",
        ALIAS: "GET_ListAccesosUsuarios",
    },
    "GET_ListAccesosSolicitud":{
        PATH_PROXY: "/api/02.Parametros/Api02SeguridadInformacion/_@GET_ListAccesosSolicitud",
        PATH: "/00.Gtwy.02/02/503/02/02/_@GET_ListAccesosSolicitud",
        METODO: "_@GET_ListAccesosSolicitud",
        ALIAS: "GET_ListAccesosSolicitud",
    },
}

export const SINPRUS02Serv = () => {

    const { mode_dev } = useContext(RenuevoContext)
    const { MSDiaconiaSINPRUS02 } = ApiServSINPRUS02();
    const { rnvProxyPetition } = useTransProxy();


    interface I_SINPRUS02_POST_LIST_ACCE_SOLI {
        PRMT_CODI_MODU: number;
        PRMT_CODI_SUBM: number;
        PRMT_CODI_SIST: number;
        PRMT_LIST_ACCE: I_DataAcceSoli[],
    }
    const SINPRUS02_POST_LIST_ACCE_SOLI = async ( { PRMT_LIST_ACCE, PRMT_CODI_MODU, PRMT_CODI_SUBM, PRMT_CODI_SIST }: I_SINPRUS02_POST_LIST_ACCE_SOLI ) => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListAccesosSolicitud
            const response = await rnvProxyPetition( mode_dev, 1, "POST", MSDiaconiaSINPRUS02, PATH, { metodo: METODO, accesos: PRMT_LIST_ACCE, modulo: PRMT_CODI_MODU, submodulo: PRMT_CODI_SUBM, sistema: PRMT_CODI_SIST  })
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
    interface I_SINPRUS02_GET_LIST_ACCE_IFX {
        PRMT_USER: string, 
        PRMT_CODI_SIST: number; 
        PRMT_CODI_MODU: number; 
        PRMT_CODI_SUBM: number;
    }
    const SINPRUS02_GET_LIST_ACCE_IFX = async ( { PRMT_USER, PRMT_CODI_SIST, PRMT_CODI_MODU, PRMT_CODI_SUBM }: I_SINPRUS02_GET_LIST_ACCE_IFX ) => {
        try {
            const { PATH, METODO } = PathsRenuevoMServices.GET_ListAccesosUsuarios
            const response = await rnvProxyPetition( mode_dev, 1, "GET", MSDiaconiaSINPRUS02, `${PATH}?Metodo=${METODO}&Usuario=${PRMT_USER}&Sistema=${PRMT_CODI_SIST}&Modulo=${PRMT_CODI_MODU}&Submodulo=${PRMT_CODI_SUBM}`, {} )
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
    return {
        SINPRUS02_POST_LIST_ACCE_SOLI,
        SINPRUS02_GET_LIST_ACCE_IFX,
    }
}
