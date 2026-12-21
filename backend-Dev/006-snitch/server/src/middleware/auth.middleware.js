import { readAccessToken} from "../utils/auth.utils.js";

export function authentication(req, res, next) {
    const accessToken = req.headers.authorization?.split(" ")[1];
    
    if (!accessToken) {
        return res.status(400).json({
            message : "Access Token  not found in the req headers"
        })
    }

    try {
        const decoded = readAccessToken(accessToken)
        
        req.user = decoded

        next()

    } catch (error) {
        res.status(401).json({
            message:"Invalid and expired access token"
        })
    }
}