import { Service } from '@angular/core';

@Service()
export class UploadFileService {

  base64ImageConverter(file: string) {
    const dataUrlParts = file.split(',');
    return {data: dataUrlParts[1], mimeType: dataUrlParts[0].match(/:(.*?);/)![1]}

  }
}
