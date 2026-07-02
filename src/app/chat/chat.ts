import { Component, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { AiFormType } from '../app';

@Component({
  selector: 'app-chat',
  imports: [FormField],
  templateUrl: './chat.html',
  styleUrl: './chat.css',
})
export class Chat {

  aiForm = input.required<FieldTree<AiFormType>>()
}
