import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { SendEmailPayload } from '../email/interfaces/send-email-payload.interface';
import { DeliveryResult } from '../email/interfaces/delivery-result.interface';
import { EmailProvider } from './provider.interface';

@Injectable()
export class MailgunProvider implements EmailProvider {
  readonly name = 'mailgun';

  async send(payload: SendEmailPayload): Promise<DeliveryResult> {
    if (payload.subject.toLowerCase().includes('[fail-mailgun]')) {
      throw new Error('Mailgun simulated failure.');
    }

    return {
      provider: this.name,
      status: 'sent',
      messageId: randomUUID(),
    };
  }
}