import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { SendEmailPayload } from '../email/interfaces/send-email-payload.interface';
import { DeliveryResult } from '../email/interfaces/delivery-result.interface';
import { EmailProvider } from './provider.interface';

@Injectable()
export class SendgridProvider implements EmailProvider {
  readonly name = 'sendgrid';

  async send(payload: SendEmailPayload): Promise<DeliveryResult> {
    if (payload.subject.toLowerCase().includes('[fail-sendgrid]')) {
      throw new Error('SendGrid simulated failure.');
    }

    return {
      provider: this.name,
      status: 'sent',
      messageId: randomUUID(),
    };
  }
}