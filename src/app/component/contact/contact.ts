import { Component } from '@angular/core';
import { Underline } from "../underline/underline";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [Underline, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  // all this values return false
  name: string = "";
  age: number | null = null; 
  email: string = "";
  password: string = "";

  // Simplified getters
  // get hasName(): boolean { return !!this.name; }
  // get hasAge(): boolean { return this.age !== null; }
  // get hasEmail(): boolean { return !!this.email; }
  // get hasPassword(): boolean { return !!this.password; }

clearFormFields(): void {
  this.name = "";
  this.age = null; 
  this.email = "";
  this.password = "";
}
  onSubmit() {
    console.log("Form submitted!");
    console.log("User Data:", {
      name: this.name,
      age: this.age,
      email: this.email,
      password: this.password
    });
  }
}