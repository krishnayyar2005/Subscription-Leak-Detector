// ========================================================================
// [CORS MIDDLEWARE]
// ========================================================================
// Design rationale: We implement a lightweight zero-dependency CORS handler
// instead of adding the external "cors" npm package.
//
// How it works: 1. Sets Access-Control-Allow-* headers on all responses
//               2. Origin "*" is used for open development flexibility
//               3. For production lockdown, replace "*" with your live URL
//                  (e.g. "https://your-domain.vercel.app")
//               4. Answers browser OPTIONS preflight requests immediately with 204
// ========================================================================

const corsMiddleware=(req,res,next)=>{

    // Allow any origin to call our API
    // In production you would replace "*" with your actual frontend URL
    res.setHeader("Access-Control-Allow-Origin","*")

    // Which request headers are allowed to be sent by the client
    res.setHeader("Access-Control-Allow-Headers","Content-Type, Authorization")

    // Which HTTP methods our API supports
    res.setHeader("Access-Control-Allow-Methods","GET,POST,PUT,DELETE,OPTIONS")

    // Browsers send a "preflight" OPTIONS request before the real request
    // to check if CORS is allowed. We reply with 204 No Content and stop here.
    if(req.method==="OPTIONS"){
        res.status(204).end()
        return
    }

    // For every other method, hand control to the next middleware
    next()
}

module.exports=corsMiddleware
