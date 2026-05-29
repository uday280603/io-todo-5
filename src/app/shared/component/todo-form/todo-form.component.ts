import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { OutletContext } from '@angular/router';
import { Itodo } from '../../model/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit , OnChanges {
  isInEditmode : boolean = false;

  @ViewChild('todoForm')todoForm !: NgForm;
  @Input() ediObj!: Itodo;

  @Output() emitNewObj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
   @Output() emitUpdateObj : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
   this.todoForm.form.patchValue(this.ediObj);
   this.isInEditmode  = true;
  }

  ngOnInit(): void {
  }

  onAddTodo(){
    if(this.todoForm.valid){
      let NEW_OBJ  = {
        ...this.todoForm.value,
        id : Date.now()
      }
      this.emitNewObj.emit(NEW_OBJ);
      this.todoForm.reset();

    }

  }

  onUpdate(){
     if(this.todoForm.valid){
      let UPDATED_OBJ  = {
        ...this.todoForm.value,
        id : this.ediObj.id
      }
      this.emitUpdateObj.emit(UPDATED_OBJ);
      this.todoForm.reset();
      this.isInEditmode = false;

    }

  }

}
