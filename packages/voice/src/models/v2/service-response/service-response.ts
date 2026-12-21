import { CallBehaviors } from '../call-behaviors';

/**
 * Full representation of a voice service resource, including its configuration and call behavior.
 */
export interface ServiceResponse {
  /** The ID of the service used. */
  serviceId: string;
  /** The secret that signs the webhook requests sent for this service. See *Request signing* on the Call webhook operation. Keep it confidential. */
  serviceSecret: string;
  /** The `Id` of the project associated with the call. */
  projectId: string;
  /** Timestamp (RFC 3339) indicating when the service was created. */
  createTime: Date;
  /**
   * Timestamp (RFC 3339) indicating when the service was last updated.
   *
   * Omitted if no updates were performed on this service.
   */
  updateTime?: Date;
  /** Voice service name, unique within the project. No leading or trailing whitespace allowed. Creating or renaming a service to a name that's already used returns `409`. */
  name: string;
  /** Description of the service */
  description?: string;
  /**
   * Indicates whether this service is set as the default for the project.
   * The default service is used when no specific service is specified in API requests.
   */
  isDefault: boolean;
  /** @see CallBehaviors */
  callBehavior?: CallBehaviors;
}
