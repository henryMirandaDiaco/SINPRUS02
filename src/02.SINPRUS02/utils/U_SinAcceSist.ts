import { I_AcceSistInteModu, I_DATA_MODU, I_PostDataAcce } from "../interfaces/I_SINPRUS02"

// export const onSelectOption_All_Acces = ( LIST_ACCE_SIN: I_DATA_MODU[], LIST_SELEC_DATA_ACCE: string[] ) => {
//     const dataAcces = [...LIST_ACCE_SIN]
//     const dataSelec = [...LIST_SELEC_DATA_ACCE]

//     let keysSist: string[] = []
//     dataAcces.forEach( it => {
//         keysSist.push(it.keyModu)
//         it.submodulos.map( it2 => {
//             keysSist.push(it2.keySubm)
//             it2.programas.map( it3 => {
//                 keysSist.push(it3.keyProg)
//             })
//         })
//     })

//     if(dataSelec.length > 0){
//         return []
//     }else{
//         return keysSist
//     }

// }

// export const onSelectOption_Modu = ( LIST_ACCE_SIN: I_DATA_MODU[], LIST_SELEC_DATA_ACCE: string[], key: string, check: boolean ) => {
//     const dataAcces = [...LIST_ACCE_SIN]
//     const dataSelec = [...LIST_SELEC_DATA_ACCE]

//     const keyModu = dataAcces.find(it => it.keyModu === key);
//     const KeysSubm = keyModu ? keyModu.submodulos.map( it => it.keySubm ) : []
//     const KeysProg = keyModu ? keyModu.submodulos.map( it => it.programas.map( it2 => it2.keyProg ).flat() ).flat() : []
//     if(check){
//         const newKeys = [ key, ...KeysSubm, ...KeysProg ]
//         return [ ...new Set([ ...dataSelec, ...newKeys ]) ]
//     }else{
//         return dataSelec.filter(it => it !== key && !KeysSubm.includes(it) && !KeysProg.includes(it) );
//     }
// }

// export const onSelectOption_Subm = ( LIST_ACCE_SIN: I_DATA_MODU[], LIST_SELEC_DATA_ACCE: string[], key: string, keySubm: string, check: boolean ) => {
//     const dataAcces = [...LIST_ACCE_SIN]
//     const dataSelec = [...LIST_SELEC_DATA_ACCE]
    
//     const keyModu = dataAcces.find(it => it.keyModu === key);
//     const KeyProg = keyModu ? keyModu.submodulos.find( it => it.keySubm === keySubm )?.programas.map( it => it.keyProg ) : []

//     if(check){
//         const newKeys = [ key, keySubm, ...KeyProg ? KeyProg : [] ]
//         return [ ...new Set([ ...dataSelec, ...newKeys ]) ]
//     }else{
//         const updatedLevel = dataSelec.filter(it => it !== keySubm && KeyProg ? !KeyProg.includes(it) : "" );
//         const hasOtherRoles = updatedLevel.some(it => it.startsWith(key) && it !== key);
//         return hasOtherRoles ? updatedLevel : updatedLevel.filter(it => it !== key);
//     }
// }

// export const onSelectOption_Prog = ( LIST_SELEC_DATA_ACCE: string[], key: string, keySubm: string, keyProg: string, check: boolean) => {
//     const dataSelec = [...LIST_SELEC_DATA_ACCE]
//     if(check){
//         const newKeys = [key, keySubm, keyProg];
//         return [...new Set([...dataSelec, ...newKeys])];
//     }else{
//         const updatedLevel = dataSelec.filter(it => it !== keyProg);
//         const hasOtherRoles = updatedLevel.some(it => it.startsWith(key) && it !== key && it.startsWith(keySubm) && it !== keySubm );
//         return hasOtherRoles ? updatedLevel : updatedLevel.filter(it => it !== keySubm && it !== key);        
//     }
// }

export const onSeleAcce = ( LIST_ACCE_SIN: I_DATA_MODU[], LIST_SELEC_DATA_ACCE: string[], keyModu: string, keySubm: string, keyProg:string, check: boolean, nive: number ) : string[] => {
    
    const dataAcce = [...LIST_ACCE_SIN]
    const dataSele = [...LIST_SELEC_DATA_ACCE]

    if( nive === 1 ){
        const keyModu1 = dataAcce.find(it => it.keyModu === keyModu);
        const KeysSubm1 = keyModu1 ? keyModu1.submodulos.map( it => it.keySubm ) : []
        const KeysProg1 = keyModu1 ? keyModu1.submodulos.map( it => it.programas.map( it2 => it2.keyProg ).flat() ).flat() : []
        if(check){
            const newKeys = [ keyModu, ...KeysSubm1, ...KeysProg1 ]
            return [ ...new Set([ ...dataSele, ...newKeys ]) ]
        }else{
            return dataSele.filter(it => it !== keyModu && !KeysSubm1.includes(it) && !KeysProg1.includes(it) );
        }
    }
    if( nive === 2 ){
        const keyModu1 = dataAcce.find(it => it.keyModu === keyModu);
        const KeyProg = keyModu1 ? keyModu1.submodulos.find( it => it.keySubm === keySubm )?.programas.map( it => it.keyProg ) : []
    
        if(check){
            const newKeys = [ keyModu, keySubm, ...KeyProg ? KeyProg : [] ]
            return [ ...new Set([ ...dataSele, ...newKeys ]) ]
        }else{
            const updatedLevel = dataSele.filter(it => it !== keySubm && KeyProg ? !KeyProg.includes(it) : "" );
            const hasOtherRoles = updatedLevel.some(it => it.startsWith(keyModu) && it !== keyModu);
            return hasOtherRoles ? updatedLevel : updatedLevel.filter(it => it !== keyModu);
        }
    }
    if( nive === 3 ){
        if(check){
            const newKeys = [keyModu, keySubm, keyProg];
            return [...new Set([...dataSele, ...newKeys])];
        }else{
            const updatedLevel = dataSele.filter(it => it !== keyProg);
            const hasOtherRoles = updatedLevel.some(it => it.startsWith(keyModu) && it !== keyModu && it.startsWith(keySubm) && it !== keySubm );
            return hasOtherRoles ? updatedLevel : updatedLevel.filter(it => it !== keySubm && it !== keyModu);        
        }
    }
    return []
}

export const onSetValuAcce = ( LIST_ACCE_SIN: I_DATA_MODU[] ) => {
    const dataAcce = [...LIST_ACCE_SIN]
    const initialSelectedKeys: string[] = [];
    dataAcce.forEach(modulo => {
        if (modulo.activo === 1) {
            initialSelectedKeys.push(modulo.keyModu);
        }
        modulo.submodulos.forEach(submodulo => {
            if (submodulo.activo === 1) {
                initialSelectedKeys.push(submodulo.keySubm);
            }
            submodulo.programas.forEach(programa => {
                if (programa.activo === 1) {
                initialSelectedKeys.push(programa.keyProg);
                }
            });
        });
    });
    return initialSelectedKeys
}

export const transAccePost = ( LIST_ACCE_SIN: I_DATA_MODU[], sis: number, codRol: string, nomRol: string ): I_PostDataAcce[] => {
    const dataSourceAcce = [...LIST_ACCE_SIN];
    return dataSourceAcce.flatMap(it =>
        it.submodulos.flatMap(it2 =>
            it2.programas.filter( it4 => it4.activo === 1 ).map(it3 => ({
                CodigoSistema: sis,
                CodigoRol: codRol,
                NombreRol: nomRol,
                CodigoModulo: it.codigoModulo,
                CodigoSubmodulo: it2.codigoSubmodulo,
                CodigoPrograma: it3.codigoPrograma
            })) || []
        ) || []
    );
}

export const getDataPostAcce = ( LIST_ACCE_SIN: I_DATA_MODU[], LIST_SELEC_DATA_ACCE: string[], sis: number, codRol: string, nomRol: string ) => {

    const dataSourceData = [...LIST_ACCE_SIN]
    const dataSourceKeys = [...LIST_SELEC_DATA_ACCE]

    const dataSourceSele = dataSourceData.map( it => {
        return {
            ...it,
            submodulos: it.submodulos.map( it2 => {
                return {
                    ...it2,
                    programas: it2.programas.filter( it3 => dataSourceKeys.includes( it3.keyProg ) )
                }
            }).filter( it2 => it2.programas.length > 0 )
        }
    }).filter( it3 => it3.submodulos.length > 0 )
    
    return dataSourceSele.flatMap(it =>
        it.submodulos.flatMap(it2 =>
            it2.programas.map(it3 => ({
                CodigoSistema: sis,
                CodigoRol: codRol,
                NombreRol: nomRol,
                CodigoModulo: it.codigoModulo,
                CodigoSubmodulo: it2.codigoSubmodulo,
                CodigoPrograma: it3.codigoPrograma
            })) || []
        ) || []
    );
}

export const getPerfAcceDefa = ( LIST_ACCE_SIN: I_AcceSistInteModu[] ) => {
    const modulosSource = [...LIST_ACCE_SIN]
    
    const progSelec: string[] = []

    modulosSource.forEach( it => {
        it.submodulos.forEach( it2 => {
            it2.programas.forEach( it3 => {
                if( it3.activo === 1 ){
                    const findModu = progSelec.findIndex( it4 => it4 === `${it3.keyModu}` )
                    if( findModu === -1 ){
                        progSelec.push(it3.keyModu)
                    }
                    const findSubm = progSelec.findIndex( it5 => it5 === `${it3.keySubm}` )
                    if( findSubm === -1 ){
                        progSelec.push(it3.keySubm)
                    }
                    const findProg = progSelec.findIndex( it6 => it6 === `${it3.keyProg}` )
                    if( findProg === -1 ){
                        progSelec.push(it3.keyProg)
                    }
                }
            })
        })
    })
    return progSelec;
}