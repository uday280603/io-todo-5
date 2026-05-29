import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../model/Itodo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss'],
})
export class TodoListComponent implements OnInit {
  @Input() getAllTodo!: Itodo[];

  @Output() emitEditObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
    @Output() emitRemoveId: EventEmitter<number> = new EventEmitter<number>();

  constructor(private _matDialg: MatDialog) {}

  ngOnInit(): void {}

  trackByFun(index: number, item: Itodo) {
    return item.id;
  }

  onEdit(editObj: Itodo) {
    this.emitEditObj.emit(editObj);
  }

  onRemove(removeId: number) {
    let matConfig = new MatDialogConfig();
    matConfig.width = '400px';
    matConfig.disableClose = true;
    matConfig.data = `Are you sure to remove the  todo with id ${removeId} ..?`;
    let matRef = this._matDialg.open(GetConfirmComponent, matConfig);
    matRef.afterClosed().subscribe((getConfirm) => {
      if (getConfirm) {
        this.emitRemoveId.emit(removeId);

      }
    });
  }
}
