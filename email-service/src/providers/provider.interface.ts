import { SendEmailPayload } from '../email/interfaces/send-email-payload.interface';
import { DeliveryResult } from '../email/interfaces/delivery-result.interface';

export const EMAIL_PROVIDERS = 'EMAIL_PROVIDERS';

export interface EmailProvider {
  readonly name: string;
  send(payload: SendEmailPayload): Promise<DeliveryResult>;
}