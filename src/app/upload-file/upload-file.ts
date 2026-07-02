import { Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';

@Component({
  selector: 'app-upload-file',
  imports: [],
  templateUrl: './upload-file.html',
  styleUrl: './upload-file.css',
})
export class UploadFile implements FormValueControl<string> {
  value = model<string>('');

  accept = input.required<string>();

  reader = new FileReader();

  constructor() {
    this.reader.onload = this.setData.bind(this);
  }

  setData() {
    this.value.set(this.reader.result as string);
  }

  onChange(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.reader.readAsDataURL(file);
    }
  }
}
