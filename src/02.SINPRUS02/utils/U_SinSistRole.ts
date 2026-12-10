import { I_DATA_SIST, I_DATA_SIST_REGIS, I_SistAcce, I_SistPost } from "../interfaces/I_SINPRUS02"

export const onSelectSist = ( LIST_SIRO_SIN: I_DATA_SIST[], LIST_SELEC_DATA: string[], keySist: string, keyRole: string, check: boolean, nive: number ) => {
    
    const dataSourceDataSist = [...LIST_SIRO_SIN];
    const dataSourceDataSele = [...LIST_SELEC_DATA];
    
    if( nive === 0 ){
        let keysSeleSist: string[] = []
        if( dataSourceDataSele.length > 0 ){
            return []
        }else{
            dataSourceDataSist.forEach( it => {
                keysSeleSist.push(it.keySist)
                it.roles.map( it2 => {
                    keysSeleSist.push(it2.keyRole)
                })
            })
        }
        return keysSeleSist
    }
    if( nive === 1 ){
        const dataSupe = dataSourceDataSist.find(it => it.keySist === keySist);
        const keysRol = dataSupe ? dataSupe.roles.map(it => it.keyRole) : [];
        if (check) {
            const newKeys = [keySist, ...keysRol];
            return [ ...new Set([ ...dataSourceDataSele, ...newKeys ]) ]
        }else{
            return dataSourceDataSele.filter(it => it !== keySist && !keysRol.includes(it));
        }
    }
    if( nive === 2 ){
        if (check) {
            const newKeys = [keySist, keyRole];
            return [...new Set([...dataSourceDataSele, ...newKeys])];
        }else{
            const updatedLevel = dataSourceDataSele.filter(it => it !== keyRole);
            const hasOtherRoles = updatedLevel.some(it => it.startsWith(keySist) && it !== keySist);
            return hasOtherRoles ? updatedLevel : updatedLevel.filter(it => it !== keySist);
        }
    }
    return []
}

export const getDataPostSist = ( LIST_SIRO_SIN: I_DATA_SIST[], LIST_SELEC_DATA_SIST: string[], exis: number, user: string ): I_SistPost[] => {
    const dataSourceSist = [...LIST_SIRO_SIN];
    const dataSourceKeys = [...LIST_SELEC_DATA_SIST]

    const dataSistSelec = dataSourceSist.map( it => {
        return {
            ...it,
            roles: it.roles.filter( it3 => dataSourceKeys.includes( it3.keyRole ) )
        }
    })

    const dataRoles = dataSistSelec.flatMap(item => item.roles);
    const mutRoles = dataRoles.map( rol => ({
        sinSosiRegiCodiSist: parseInt(rol.keySist),
        sinSosiRegiCodiRole: rol.codigoRol.toString(),
        sinSosiRegiRegiExis: exis,
        sinSosiRegiUsuaNetb: user
    }))
    return mutRoles
}

export const getSistEdit = ( dataEditRol: I_DATA_SIST_REGIS[] )   => {
    const dataSourceEditSist = [...dataEditRol]
    const dataSourceEditSele: string[] = [];
    if( dataSourceEditSist.length === 0 ){
        return []
    }
    dataSourceEditSist.forEach( it => {
        const findSist = dataSourceEditSele.findIndex( it2 => it2 === `${it.codigoSistema}` )
        if( findSist === -1 ){
            dataSourceEditSele.push(`${it.codigoSistema}`)
        }
        const findRole = dataSourceEditSele.findIndex( it2 => it2 === `${it.codigoSistema}_${it.codigoRol}` )
        if( findRole === -1 ){
            dataSourceEditSele.push(`${it.codigoSistema}_${it.codigoRol}`)
        }
    });
    
    return dataSourceEditSele
}

export const getPerfSistRole = ( DATA_SIST: I_SistAcce[] ) => {
    const dataSource = [...DATA_SIST]
    let dataSourceActive: string[] = [] 

    dataSource.forEach( it => {
        it.roles.forEach( it2 => {
            if( it2.activo === 1 ){
                const findSist = dataSourceActive.findIndex( it3 => it3 === `${it2.keySist}` )
                if( findSist === -1 ){
                    dataSourceActive.push(`${it2.keySist}`)
                }
                const findRole = dataSourceActive.findIndex( it4 => it4 === it2.keyRole )
                if(findRole){
                    dataSourceActive.push( it2.keyRole );
                }
            }
        })
    })    
    return dataSourceActive;
}