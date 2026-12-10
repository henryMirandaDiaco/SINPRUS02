import { I_AcceSistInteModu, I_DATA_CAMB_PERF, I_DATA_MODU, I_DATA_SIST, I_SistAcce } from "../interfaces/I_SINPRUS02";

export const formatDataRosi = ( dataSource: I_DATA_SIST[], tipoSist: number ) => {
    if(dataSource.length == 0 || tipoSist == 0 ){
        return []
    }

    const formatDataSist = dataSource.map( (it) => ({
        ...it,
        keySist: `${it.codigoSistema}`,
        roles: it.roles.map( (it2) => ({
            ...it2,
            keyRole: `${it.codigoSistema}_${it2.codigoRol}`,
            keySist: `${it.codigoSistema}`,
        }))
    }) ).filter( it => it.nivelSistema != 2 )
    
    return formatDataSist
}

export const formatSistAcce = ( dataSource: I_SistAcce[] ) => {
    if(dataSource.length == 0 ){
        return []
    }

    const formatDataSist = dataSource.map( (it) => ({
        ...it,
        keySist: `${it.codigoSistema}`,
        roles: it.roles.map( (it2) => ({
            ...it2,
            keyRole: `${it.codigoSistema}_${it2.codigoRol}`,
            keySist: `${it.codigoSistema}`,
        }))
    }) ).filter( it => it.nivelSistema != 2 )
    
    return formatDataSist
}

export const formatDataAcsi = ( dataSource: I_DATA_MODU[] ) => {
    if(dataSource.length == 0){
        return []
    }
    const formatDataAcce = dataSource.map( it => ({
        ...it,
        keyModu: `${it.codigoModulo}`,
        submodulos: it.submodulos.map( it2 => ({
            ...it2,
            keyModu: `${it.codigoModulo}`,
            keySubm: `${it.codigoModulo}_${it2.codigoSubmodulo}`,
            programas: it2.programas.map( it3 => ({
                ...it3,
                keyModu: `${it.codigoModulo}`,
                keySubm: `${it.codigoModulo}_${it2.codigoSubmodulo}`,
                keyProg: `${it.codigoModulo}_${it2.codigoSubmodulo}_${it3.codigoPrograma}`
            }))
        }))
    }))
    return formatDataAcce
}

export const formatDataAcce = ( dataSource: I_AcceSistInteModu[] ) => {
    if(dataSource.length == 0){
        return []
    }
    const formatDataAcce = dataSource.map( it => ({
        ...it,
        keyModu: `${it.codigoModulo}`,
        submodulos: it.submodulos.map( it2 => ({
            ...it2,
            keyModu: `${it.codigoModulo}`,
            keySubm: `${it.codigoModulo}_${it2.codigoSubmodulo}`,
            programas: it2.programas.map( it3 => ({
                ...it3,
                keyModu: `${it.codigoModulo}`,
                keySubm: `${it.codigoModulo}_${it2.codigoSubmodulo}`,
                keyProg: `${it.codigoModulo}_${it2.codigoSubmodulo}_${it3.codigoPrograma}`
            }))
        }))
    }))
    return formatDataAcce
}

export const fromatDataCamb = ( dataSource: I_DATA_CAMB_PERF[] ) => {

    if(dataSource !== null){
        const cambios = [...dataSource]
    
        const dataCambioIndex = cambios.map( (it, index) => ({
            sistema: it.sistema,
            descripcion: it.descripcion,
            accion: it.accion,
            key: index
        }))
        return dataCambioIndex
    }
    return []
}