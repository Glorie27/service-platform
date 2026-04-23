import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class StorageService {
  private readonly httpClient: AxiosInstance;

  constructor(private readonly configService: ConfigService) {
    this.httpClient = axios.create({
      baseURL: this.configService.get<string>('storage.serviceUrl'),
      headers: {
        'x-api-key': this.configService.get<string>('storage.apiKey'),
      },
    });
  }

  async getFile(accountId: string, objectKey: string): Promise<Buffer> {
    const response = await this.httpClient.get(`/objects/public/${accountId}/${objectKey}`, {
      responseType: 'arraybuffer',
    });
    return Buffer.from(response.data);
  }

  async getFileByObjectId(objectId: string): Promise<Buffer> {
    const response = await this.httpClient.get(`/objects/${objectId}/download`, {
      responseType: 'arraybuffer',
    });
    return Buffer.from(response.data);
  }
}