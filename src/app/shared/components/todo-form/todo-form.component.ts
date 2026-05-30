import { Component, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../../model/todo';
import { TodosService } from '../../service/todo.service';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snack-bar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
isInEditMode : boolean =false
editTodo !: Itodo
@ViewChild('todoForm')todoForm  !: NgForm
 
  constructor(private _todoService:TodosService,
    private _snackBar : SnackbarService,
    // private _snackBar = Inject(SnackbarService)
    
    
  ) { }

    ngOnInit(): void {
      this.onTodoPatch()
    //  this._todoService.editTodoSub$.subscribe({
    //   next:data =>{
    //     console.log(data)
    //     this.todoForm.form.patchValue(data)
        
    //   }
    //  })
       
  }
  
// ngOnChanges(changes:SimpleChanges):void{
//   console.log(changes)

 
// }
// onTodoSubmit(todoForm: NgForm){
//   //OBJECtT
// console.log(todoForm.value)

// }

onTodoSubmit(){
  //OBJECtT
  console.log(this.todoForm);
  
if(this.todoForm.valid){
 let NEW_TODO :Itodo = {...this.todoForm.value, todoid :Date.now().toString()}
//  NEW_TODO.todoid = Date.now().toString()
this.todoForm.reset()
this._todoService.addTodo(NEW_TODO).subscribe({
  next: data =>{
    console.log( data);
    this._snackBar.openSnackBar(data.msg)
  },
  error: err =>{
    console.log(err)
  }
})
 }
}
onTodoPatch(){
  //deta ko patch in form

  this._todoService.editTodoSub$.subscribe({
    next : data =>{
      this.editTodo = data
      console.log(data)
      this.isInEditMode =true
      this.todoForm.form.patchValue(data)
    }
  })
}
onUpdate(){
  if(this.todoForm.valid){
    let UPDATED_OBJ: Itodo={
      ...this.todoForm.value,
      todoid: this.editTodo.todoid

    }
    console.log(UPDATED_OBJ);
    this._todoService.updatedTodo(UPDATED_OBJ)
    .subscribe({
      next : res =>{
this._snackBar.openSnackBar(res.msg)
      },
      error : err => {
         this._snackBar.openSnackBar(err.msg)
      }
    })
  }
}
}
