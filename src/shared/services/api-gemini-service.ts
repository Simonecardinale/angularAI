import { inject, resource, Service, signal } from '@angular/core';
import { ContentListUnion, GoogleGenAI } from '@google/genai';
import DOMPurify from 'dompurify'
import {marked} from 'marked'
import { AiFormType } from '../../app/app';
import { UploadFileService } from './upload-file-service';

@Service()
export class ApiGeminiService {
  uploadFileService = inject(UploadFileService);

  prompt = signal<AiFormType | undefined>(undefined);

  contentResource = resource({
    params: () => this.prompt(),
    loader: async ({ params, abortSignal }) => {
      if (!params) return undefined;

      const contents: ContentListUnion = [{ text: params.prompt }];

      if (params.file) {
      contents.push({
        inlineData: this.uploadFileService.base64ImageConverter(params.file)
      })
      }


      const response = await new GoogleGenAI({
        apiKey: 'xxxxxxx',
      }).models.generateContent({
        model: 'gemini-2.5-flash',
        contents,
        config: {
          abortSignal,
          temperature: 0.2,
          // Nota: metto 500 per risparmiare token, anche se la response tocca max con le immagini
          maxOutputTokens: 500,

        },
      });
      return DOMPurify.sanitize(marked.parse(response.text ?? '') as string);
    },
  });
}
