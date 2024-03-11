import * as user from "../models/users.js"

// auth middleware - function that builds another function
// Looks at the authentication key in the headers 
// it looks the user up by the key, if the authentication key is invalid or forbidden then access is denied and the function does not execute next()
export default function auth(allowed_roles) {
    return function (req, res, next) {

        const authentication_key = req.get("X-AUTH-KEY")

        if (authentication_key) {

            user.getByAuthenticationKey(authentication_key)
                .then(user => {
                    if (allowed_roles.includes(user.user_role)) {
                        next()
                    } else {
                        res.status(403).json({
                            status: 403,
                            message:
                                "Access forbidden",
                        });
                    }
                })
                .catch(error => {
                    res.status(401).json({
                        status: 401,
                        message: "Authentication key invalid",
                        error
                    })
                })
        } else {
            res.status(401).json({
                status: 401,
                message: "Authentication key missing",
            });
        }
    };
}
