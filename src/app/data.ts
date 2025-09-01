export interface Task{
    id:number;
    title:string;
    status:string;
    dueDate:Date;
}

export interface User{
    forEach(arg0: (data: any) => void): unknown;
    email:string;
    password:string;
}