interface ApiResponseType {
    statusCode: number;
    data: any;
    message: string
}

export class ApiResponse implements ApiResponseType {
    public statusCode: number;
    public data: any;
    public message: string;

    constructor(statusCode = 200, data = [], message = 'Success'){
        this.statusCode = statusCode;
        this.data = data;
        this.message = message
    }
}