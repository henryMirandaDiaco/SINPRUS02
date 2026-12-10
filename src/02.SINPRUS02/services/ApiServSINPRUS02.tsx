import { useContext } from "react";
import { RenuevoContext } from "../../01.dynasty/context";
import axios from "axios";

// MSDiaconiaSINPRUS02
// export const ApiServSINPRUS02 = () => {

//     const { webconf, session, mode_dev } = useContext( RenuevoContext );

//     const MSDiaconiaSINPRUS02 = axios.create({
//         baseURL: mode_dev === "devpx" ? "/MSDiaconiaProxy" : mode_dev === "prod" ? "/ProxyMF/ProxyMFRequestPost" : mode_dev === "devp" ? webconf.web_server[1].path : "/ProxyMF/ProxyMFRequestPost",
//         maxBodyLength: Infinity,
//         headers:{
//             Authorization: "Bearer " + session.KeyTokenCore 
//         }
//     });

//     // const MSDiaconiaSINPRUS023 = axios.create({
//     //     baseURL: mode_dev === "devpx" ? "/ServDiaconiaProxy" : mode_dev === "prod" ? "/ProxyMF/ProxyMFRequestPost" : mode_dev === "devp" ? webconf.web_server[1].path : "/ProxyMF/ProxyMFRequestPost",
//     //     maxBodyLength: Infinity,
//     //     headers:{
//     //         Authorization: "Bearer " + session.KeyTokenCore 
//     //     }
//     // });

//     return {
//         MSDiaconiaSINPRUS02,
//         // MSDiaconiaSINPRUS023
//     }
// }

export const ApiServSINPRUS02 = () => {
    const {session, webconf, mode_dev } = useContext(RenuevoContext);
    const MSDiaconiaSINPRUS02 = axios.create({
        baseURL: mode_dev == "devpx" ? "/MSDiaconiaProxy" : mode_dev === "prod" ? "/ProxyMF/ProxyMFRequestPost" : mode_dev === "devp" ? webconf.web_server[1].path : "/ProxyMF/ProxyMFResquestPost",
        maxBodyLength: Infinity,
        headers: {
            Authorization: "Bearer "+session.KeyTokenCore
        }
    });
 
    return {
        MSDiaconiaSINPRUS02
    }
}