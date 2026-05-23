interface ErrorType {
    statusCode: number;
    message: string;
    errors?: string[];
    stack?: string
}

export class ApiError extends Error implements ErrorType {

    public statusCode: number; 
    public message: string;
    public errors?: string[];
    public stack?: string;
    public data: any;

    constructor(statusCode = 400, message = 'Something went wrong !!!', errors = [], stack = ''){
        super(message)
        this.statusCode = statusCode;
        this.message = message;
        this.errors = errors;
        this.data = null;
        
        if(stack){
            this.stack = stack
        }else {
            Error.captureStackTrace(this, this.constructor)
        }

    }

}