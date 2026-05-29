import { Component, OnInit } from '@angular/core';

import { SnackbarService } from '../../service/snackbar.service';
import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss'],
})
export class TodoDashboardComponent implements OnInit {

  editObjToPatch!: Itodo;

  todoArr : Itodo[] = [
  {
    id: 1,
    todoItem: 'HTML',
    isCompleted: false,
  },
  {
    id: 2,
    todoItem: 'CSS',
    isCompleted: true,
  }
];

  constructor(private _snackbar: SnackbarService) {}

  ngOnInit(): void {
   
  }

  getNewTodoObj(newObj: Itodo) {
    this.todoArr.unshift(newObj);
    this._snackbar.openSnackbar(
      `The todo with id ${newObj.id} is Added Successfully.!!`,
    );
  }
  geteditObj(editObj: Itodo) {
    this.editObjToPatch = editObj;
  }

  getUpdateObj(updatedObj: Itodo) {
    let GETINDEX = this.todoArr.findIndex((t) => t.id === updatedObj.id);
    this.todoArr[GETINDEX] = updatedObj;
    this._snackbar.openSnackbar(
      `The todo with id ${updatedObj.id} is Updated Successfully.!!`,
    );
  }
  getRemove(removeId: number) {
    let GETINDEX = this.todoArr.findIndex((t) => t.id === removeId);
    this.todoArr.splice(GETINDEX, 1);
    this._snackbar.openSnackbar(
      `Todo with id ${removeId} is removed Successfully.!!`,
    );
  }
}
