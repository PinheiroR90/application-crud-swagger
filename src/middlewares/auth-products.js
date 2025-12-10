const authProd = (req,res,next) =>{
    const token =  req.headers.authorization;

    if(!token) return res.status(401).send();

    const user = token.split(" ")[1];

    if(user === 'admin') return next();

    return res.status(401).send();
}

module.exports = authProd;