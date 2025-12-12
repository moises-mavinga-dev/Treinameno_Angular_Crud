import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Expense } from '../models/expense.model';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
 
 
private expenseSignal = signal<Expense[]>([]);

  constructor(private http: HttpClient) {}
// GET ALL EXPRESNSES
  getExpenses(){
    this.http.get<Expense[]>('http://localhost:3000/expenses')
    .subscribe(expenses=>this.expenseSignal.set(expenses));
  }
  get expenses(){
    return this.expenseSignal;
  }
  // Add Expenses
  addExpenses(expense : Expense ){
    this.http.post('http://localhost:3000/expenses',expense)
    .subscribe(()=>this.getExpenses());
  }
  // Delete Expense
  deleteExpense(id:number){ 
    this.http.delete(`http://localhost:3000/expenses/${id}`)
    .subscribe(()=>this.getExpenses());
  }

  //Update Expense
  updateExpense(id:number, updateExpense:Expense){
    return this.http.put(`http://localhost:3000/expenses/${id}`, updateExpense)
    .subscribe(()=>this.getExpenses());
  }
  // Get By Id
  getExpenseById(id:number){
    return this.expenseSignal().find(expense=>expense.id==id);
  }
}
   