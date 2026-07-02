import { Component, inject, signal } from '@angular/core';
import { disabled, form, FormField, required } from '@angular/forms/signals';
import { Chat } from "./chat/chat";
import { ApiGeminiService } from '../shared/services/api-gemini-service';
import { UploadFile } from './upload-file/upload-file';

export type AiFormType = {prompt: string, file: string}

@Component({
  selector: 'app-root',
  imports: [Chat, UploadFile, FormField],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  apiGeminiService = inject(ApiGeminiService);

  formModel = signal<AiFormType>({ prompt: '', file: '' });

  aiForm = form(this.formModel, (field) => {
    required(field.prompt, { message: 'Prompt required' });
    disabled(field.prompt, { when: () => this.apiGeminiService.contentResource.isLoading() });
  });

  submitForm(event: Event) {
    event.preventDefault();
    this.apiGeminiService.prompt.set(this.aiForm().value());
  }
}
