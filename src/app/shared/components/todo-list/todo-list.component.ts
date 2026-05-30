import { Component, OnInit } from '@angular/core';
import { TodosService } from '../../service/todo.service';
import { SnackbarService } from '../../service/snack-bar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Itodo } from '../../model/todo';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
todoArr : Array<Itodo>=[]

  constructor(private _TodoService : TodosService,
    private _snackBar :SnackbarService,
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
    this._TodoService.fetchTodos()
   .subscribe({
    next:data =>{
     this.todoArr =data
    },
    error :err =>{
      console.log(err);
    }
   })
 
  
  }
// fetchTodos(){
//   this._TodoService.fetchTodos()
//   .subscribe({
//     next : data =>{
//       this.todoArr = data
//     },
//     error : err =>{
//       console.log(err)
//     }
//   })
// }

onRemove(id : string){
  let matConfig = new MatDialogConfig()
  matConfig.width ='350px';
  matConfig.disableClose = true;
  matConfig.data =`Are You sure, you want to remove todowith id ${id}`
  let matRef = this._matDialog.open (GetConfirmComponent, matConfig )
  matRef .afterClosed()
  .subscribe(res => {
if(res){

  this._TodoService.removeTodo(id)
.subscribe({
  next : res =>{
    this._snackBar.openSnackBar(res.msg)
  },
  error : err =>{
    this._snackBar.openSnackBar(err.msg)
  }
})
}
  })
}
onTodoEdit(todo:Itodo){
  console.log(todo)
  this._TodoService.editTodoSub$.next(todo)
}

}
