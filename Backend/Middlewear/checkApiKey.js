const checkApiKey = (req,res,next) => {
    const api_key = process.env.ADMIN_API_KEY;
    if(req.headers["x-admin-api-key"] !== api_key){
        return res.status(401).json({"message" : "unauthorized Access"});
    }

    next();
}

module.exports = checkApiKey;