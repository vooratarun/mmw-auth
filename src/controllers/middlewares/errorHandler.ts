// Dependencies

// Requirements

import * as ei from "./../../typescript_helpers/interfaces/express";


class ErrorHandler {

    catchErrors = (fn: any)=> (request : ei.Request, response : ei.Response, next : ei.NextFunction)=>
        fn(request, response, next)
            .catch((e : any)=> {
                if(e.response) {
                    e.status = e.response.status;
                }
                next(e);
            });

}

export default new ErrorHandler();
