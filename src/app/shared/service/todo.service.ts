import { Injectable } from "@angular/core";
import { Itodo, ItodoRes } from "../model/todo";
import { HttpClientModule } from "@angular/common/http";
import { Observable, of, Subject } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class TodosService{

todoArr:Array<Itodo>=[
    {
    todoItem:'js',
    todoid:'123',
    },
     {
      todoItem : 'ts',
      todoid: '124',
    },
     {
      todoItem : 'Angular',
      todoid: '125',
    },

  ]
  

  //module  == HttpModule >>  GET , POST, PUT, DELETE
  editTodoSub$  : Subject<Itodo>=new Subject<Itodo>()

  constructor(private_http: HttpClientModule)

  {}
//Get multiple todos

  fetchTodos():Observable<Itodo[]>{
    //API call to fetch TODOS data from DB
    return of(this.todoArr);
  }

  // fetchMsg() :Observable<string>{
  //   return of ('Hello Angular !!!!')
  // }

  // fetchUserId() : Observable<number>{
  //   //API 
  //   return of(1234)
  // }
  
//   fetchTodos() :Observable<any>{
//     //API call to fetch TODOS data from DB
//  return this._http.get('https://jsonplaceholder.typicode.com/todos')
//   }
  //get single todo

  //add new todo
addTodo(todo:Itodo):Observable<ItodoRes>{

  //api call add to new deta in db
  this.todoArr.push(todo)
  let res ={
    msg : `New todo Item with id ${todo.todoid} Created Successfully.!!!`,
    data:todo
  }
  return of(res)
}
  //remove todo
removeTodo(id:string):Observable<ItodoRes> {
//api call to remove Todo
let GET_INDEX =this.todoArr.findIndex(t =>t.todoid == id)
 let REMOVED_TODO  = this.todoArr.splice(GET_INDEX, 1)
  return of({
  msg : `The todo item with id ${REMOVED_TODO[0].todoid} is removed successfully !!!!`,
  data : REMOVED_TODO[0]
})
}
  //update todo
  updatedTodo(updatedTodo : Itodo):Observable<ItodoRes>{
let  GET_INDEX = this.todoArr.findIndex(t => t.todoid === updatedTodo.todoid)
this.todoArr[GET_INDEX]=updatedTodo

return of({
  msg : `The todo item with id ${updatedTodo.todoid} is updated Successfully !!!`,
  data : updatedTodo
})
  }
  
}